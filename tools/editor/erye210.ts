import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, type Page, type Request } from '@playwright/test';
import { appendPromptText, submitCurrentPrompt } from '../../src/workspace.js';
import {nativeProtocolMark210} from './erye210-native-protocol.js';

type Json = Record<string, any>;
export const rails210 = ['媒体', '文稿', '字幕', '配音', '水印'];
export class Prerequisite210 extends Error {}
export const prompts210 = {
  '003': '请识别本次上传的 E196-A.mp4 中的英语语音，生成英语字幕并烧录到视频中；保留原片完整20秒画面、原声和1920×1080分辨率，不翻译、不裁剪、不增加水印。请交付带英语字幕的MP4及独立英语SRT字幕文件，方便随后进入字幕编辑。',
  '005': '请分析当前工程的原始20秒视频 E196-A.mp4 中的停顿和口水词，提供清理候选并打开审核剪辑界面，保留完整英语文稿。只分析和审核，不移除或应用候选，不裁剪、不生成成片、不改变字幕、原声和水印；等我明确确认后再应用。',
};

/** Fresh fixtures use existing, observed production APIs. Navigation is always exercised in the UI. */
export class Navigation210 {
  readonly origin: string;
  readonly prepared: Record<string, Json> = {};
  readonly checks: Json[] = [];
  latestProjectId = '';
  caseWorkspaceId = '';
  private workspaceAttempts = 0;
  readonly writes: Array<{ method: string; pathname: string }> = [];
  private listener = (r: Request) => {
    const u = new URL(r.url());
    const project = u.pathname.match(/^\/cloud-tool-api\/v1\/editor\/projects\/([a-f0-9-]+)$/);
    if (u.origin === this.origin && r.method() === 'GET' && project) this.latestProjectId = project[1];
    if (u.origin === this.origin && /POST|PUT|PATCH|DELETE/.test(r.method())
      && /\/editor\/projects\/(save|commit)|\/agent\/runs|\/conversations\/[^/]+\/(turns|messages)/.test(u.pathname))
      this.writes.push({ method: r.method(), pathname: u.pathname });
  };
  constructor(readonly page: Page, readonly out: string, origin: string) {
    this.origin = new URL(origin).origin;
    page.setDefaultTimeout(20_000);
    page.setDefaultNavigationTimeout(60_000);
    page.on('request', this.listener);
  }
  dispose() { this.page.off('request', this.listener); }
  async record(name: string, value: unknown) {
    await mkdir(this.out, { recursive: true });
    await writeFile(path.join(this.out, name + '.json'), JSON.stringify(value, null, 2));
  }
  async shot(name: string) {
    await mkdir(this.out, { recursive: true });
    const file = path.join(this.out, name + '.png');
    await this.page.screenshot({ path: file }); return file;
  }
  canCaptureCurrentCase() {
    const u = new URL(this.page.url()); if (u.origin !== this.origin) return false;
    const ids = Object.values(this.prepared).map(f => f.cid).filter(Boolean);
    if (ids.some(cid => u.pathname === '/c/' + cid)) return true;
    const wid = this.caseWorkspaceId || process.env.CINLINK_ERYE210_OWNED_WORKSPACE_ID;
    if (wid && u.pathname === '/' && u.searchParams.get('project_id') === wid) return true;
    return u.pathname.startsWith('/login') && ids.some(cid => [...u.searchParams.values()].some(v => v.includes(cid)));
  }
  async json(route: string, data?: Json, method: 'get' | 'put' | 'post' = 'get'): Promise<Json> {
    if(process.env.CINLINK_ERYE210_HOSTED_CLIENT==='1'&&method==='get'){
      const modulePath=process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE!;
      if(/^\/runtime-api\/v1\/conversations\/[^/?]+(?:\/messages(?:\?.*)?)?$/.test(route)||/^\/cloud-tool-api\/v1\/editor\/projects(?:\/[^/?]+|\?.*)?$/.test(route))return this.page.evaluate(async({modulePath,route})=>{
        const c=(await import(modulePath)).c,u=new URL(route,location.origin),id=u.pathname.split('/').at(-1);
        if(u.pathname.endsWith('/messages'))return c.listConversationMessages(u.pathname.split('/').at(-2),{limit:200});
        if(u.pathname.includes('/conversations/'))return c.getConversation(id,{messageLimit:200,includeProjectJson:true});
        if(id==='projects')return c.listEditorProjects({conversationId:u.searchParams.get('conversation_id')||''});
        return c.getEditorProject(id);
      },{modulePath,route});
    }
    if (process.env.CINLINK_ERYE210_CDP_ENDPOINT) {
      // CDP's APIRequestContext can lack an existing incognito context's cookies. Use the
      // signed-in page's same-origin fetch; never copy credentials into scripts or reports.
      if (new URL(this.page.url()).origin !== this.origin) throw new Prerequisite210('当前Chrome页面不是目标环境');
      if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE)await nativeProtocolMark210(this.page,process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE);
      const read = () => this.page.evaluate(async ({ route, data, method, nativeModule,hosted }) => {
        const request = nativeModule ? (await import(nativeModule)).c._fetch.bind((await import(nativeModule)).c) : fetch;
        const c=nativeModule?(await import(nativeModule)).c:null;
        const target=hosted?route.replace(/^\/runtime-api/,c.runtimeBase).replace(/^\/platform-api/,c.cloudBase).replace(/^\/cloud-tool-api/,c.cloudToolExecutorBase):route;
        const response = await request(target, { method: method.toUpperCase(), credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(45_000),
          ...(data ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {}) });
        return { status: response.status, body: response.ok ? await response.json() : null };
      }, { route, data, method, nativeModule: process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE || '',hosted:process.env.CINLINK_ERYE210_HOSTED_CLIENT==='1' });
      let result: {status:number;body:Json|null};
      try { result = await read(); }
      catch {
        if (method !== 'get') throw new Prerequisite210(`请求中断：${route.split('?')[0]}；先核对原工程/任务，不自动重发`);
        await this.record('readonly-get-interruption', { pathname: route.split('?')[0], retry: 1, mutationResubmitted: false });
        result = await read().catch(() => { throw new Prerequisite210(`只读请求仍中断：${route.split('?')[0]}；保留原工程/任务，无业务重发`); });
      }
      if (result.status < 200 || result.status >= 300) throw new Prerequisite210(`前置/回读请求 ${route.split('?')[0]} HTTP ${result.status}`);
      if (!result.body) throw new Prerequisite210(`前置/回读请求 ${route.split('?')[0]} 未返回可核验结果`);
      return result.body;
    }
    const response = await this.page.request[method](this.origin + route, data ? { data } : {})
      .catch(() => { throw new Prerequisite210(`请求中断：${route.split('?')[0]}；先核对原工程/任务，不自动重发`); });
    if (!response.ok()) throw new Prerequisite210(`前置/回读请求 ${route.split('?')[0]} HTTP ${response.status()}`);
    return response.json();
  }
  get(pid: string) { return this.json('/cloud-tool-api/v1/editor/projects/' + pid); }
  async visibleProjectId() {
    if(!process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE)return this.latestProjectId;
    const name=await this.page.locator('.ed-project-trigger .ed-project-name').textContent();
    if(!name||name==='空白工程')return '';
    const cid=new URL(this.page.url()).pathname.match(/^\/c\/([^/]+)/)?.[1];
    const list=await this.json('/cloud-tool-api/v1/editor/projects'+(cid?'?conversation_id='+encodeURIComponent(cid):''));
    const matches=(list.items||[]).filter((p:Json)=>p.name===name);
    if(matches.length!==1)throw new Prerequisite210('当前页面工程在真实工程列表中无法唯一定位，未任意选取');
    return String(matches[0].project_id);
  }
  messages(cid: string) { return this.json('/runtime-api/v1/conversations/' + cid + '/messages?limit=200'); }
  async editorTool(name: string, args: Json): Promise<Json> {
    if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE&&name==='editor_asset_read_url'){
      return this.page.evaluate(async({modulePath,fileId})=>{const blob=await(await import(modulePath)).c.fetchFileBlob(fileId);if(!(blob instanceof Blob))throw Error('实际原任务文件尚不可读取');return{file_id:fileId,url:URL.createObjectURL(blob),size:blob.size,mime_type:blob.type,source:'actual-native-client-file-blob'};},{modulePath:process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE,fileId:args.file_id});
    }
    const body = await this.json('/cloud-tool-api/mcp/editor', { jsonrpc: '2.0', id: randomUUID(), method: 'tools/call', params: { name, arguments: args } }, 'post');
    if (body.result?.isError || body.error) throw new Prerequisite210(`读取原任务/文件失败：${name}；保留原任务，不重新提交`);
    return body.result?.structuredContent || {};
  }
  async editorTask(pid: string, taskId: string) {
    if(process.env.CINLINK_ERYE210_EXECUTION_MODULE)return this.page.evaluate(async({modulePath,pid,taskId})=>{const execution=(await import(modulePath)).e;await execution.restore(pid);const task=execution.get(pid,taskId);if(!task)throw Error('原任务记录不存在，不能重发');return task;},{modulePath:process.env.CINLINK_ERYE210_EXECUTION_MODULE,pid,taskId});
    if(process.env.CINLINK_ERYE210_HOSTED_CLIENT==='1')return this.editorTool('editor_task_get',{project_id:pid,task_id:taskId});
    if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE){const body=await this.json('/cloud-tool-api/mcp/editor',{jsonrpc:'2.0',id:randomUUID(),method:'editor.task.get',params:{project_id:pid,task_id:taskId}},'post');if(body.error||body.result?.isError)throw new Prerequisite210('当前原任务状态读取失败，保留任务，不重新提交');return body.result?.structuredContent||{};}
    return this.editorTool('editor_task_get', { project_id: pid, task_id: taskId });
  }
  nav() { return this.page.getByRole('navigation', { name: '编辑器功能', exact: true }); }
  rail(name: string) { return this.nav().getByRole('button', { name, exact: true }); }
  async choose(name: string) {
    const b = this.rail(name);
    if (await b.getAttribute('aria-pressed') !== 'true') await b.click();
    await expect(b).toHaveAttribute('aria-pressed', 'true');
    await expect(this.page.locator('.ed-inspector')).toBeVisible();
    await this.expectPanel(name);
  }
  async expectPanel(name: string) {
    const panel = this.page.locator('.ed-inspector');
    if (name === '媒体') await expect(panel.getByRole('button', { name: '聊天', exact: true })).toBeVisible();
    if (name === '文稿') await expect(panel.getByRole('region', { name: '文稿', exact: true })).toBeVisible();
    if (name === '字幕') await expect(panel.getByRole('button', { name: '样式', exact: true })).toBeVisible();
    if (name === '配音') await expect(panel.locator('.ed-voice-panel')).toBeVisible();
    if (name === '水印') await expect(panel.getByRole('button', { name: '图片水印', exact: true })).toBeVisible();
  }
  async sub(name: '文字水印' | '图片水印') {
    const b = this.page.getByRole('button', { name, exact: true });
    if (await b.getAttribute('aria-pressed') !== 'true') await b.click();
    await expect(b).toHaveAttribute('aria-pressed', 'true');
  }
  async state() {
    return {
      name: await this.page.locator('.ed-project-trigger .ed-project-name').innerText(),
      module: await this.nav().locator('button[aria-pressed=true]').allTextContents(),
      playhead: await this.page.getByRole('slider', { name: '预览播放进度', exact: true }).inputValue(),
      selected: await this.page.locator('.ed-timeline-clip.is-selected').evaluateAll(es => es.map(e => e.getAttribute('aria-label'))),
      media: await this.page.locator('[aria-label="工程实时预览"] video').evaluateAll(es => es.map(e => ({ paused: (e as HTMLVideoElement).paused, duration: (e as HTMLVideoElement).duration }))),
    };
  }
  async createWorkspace() {
    const id = randomUUID();
    const attempt = ++this.workspaceAttempts;
    await this.record(`workspace-create-${attempt}-attempt`, { workspaceId: id, attemptedAt: new Date().toISOString(), accepted: false });
    if(process.env.CINLINK_ERYE210_HOSTED_CLIENT==='1')await this.page.evaluate(async({modulePath,id})=>(await import(modulePath)).c.saveProject({project_id:id,display_name:'ERYE210-自动化-'+Date.now()}),{modulePath:process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE!,id});
    else await this.json('/runtime-api/v1/projects/' + id, { project_id: id, display_name: 'ERYE210-自动化-' + Date.now() }, 'put');
    await this.record(`workspace-create-${attempt}-attempt`, { workspaceId: id, accepted: true });
    return id;
  }
  async createConversation(wid: string, id: string) {
    const cid = randomUUID(), title = `ERYE210-${id}-${Date.now()}`;
    await this.record(id + '-conversation-create-attempt', { workspaceId: wid, conversationId: cid, title, attemptedAt: new Date().toISOString() });
    if(process.env.CINLINK_ERYE210_HOSTED_CLIENT==='1')await this.page.evaluate(async({modulePath,cid,wid,title})=>(await import(modulePath)).c.saveConversation({conversation_id:cid,project_id:wid,title},{messageLimit:30,includeProjectJson:true}),{modulePath:process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE!,cid,wid,title});
    else await this.json('/runtime-api/v1/conversations/' + cid, { conversation_id: cid, project_id: wid, title,
      messages_partial: true, response_message_limit: 30, response_include_editor_project: true }, 'put');
    return { cid, title };
  }
  async waitForWorkspaceReady(timeout = 90_000) {
    let reconnected = false;
    try {
      await expect.poll(async () => {
        if (new URL(this.page.url()).pathname.startsWith('/login')) throw new Prerequisite210('Chrome当前已跳转登录页，需恢复登录后沿原工程继续');
        if (await this.page.locator('#workspace-prompt').isVisible().catch(() => false) && await this.page.locator('#workspace-prompt').isEnabled().catch(()=>false) && !await this.page.getByText(/^正在加载会话详情(?:…|\.\.\.)?$/).isVisible().catch(()=>false)) return true;
        const retry = this.page.getByRole('alert').filter({ hasText: 'Conversation SSE timed out.' }).getByRole('button', { name: '重试', exact: true });
        if (!reconnected && await retry.isVisible().catch(() => false)) {
          reconnected = true; await this.record('workspace-load-reconnect', { conversation: new URL(this.page.url()).pathname, connectionRetry: 1, taskResubmitted: false }); await retry.click();
        }
        return false;
      }, { timeout, intervals: [250, 500, 1000] }).toBe(true);
    } catch (error) {
      if (error instanceof Prerequisite210) throw error;
      throw new Prerequisite210('当前会话详情/工作台尚未加载就绪；保留原工程和任务，未重新提交业务动作');
    }
  }
  async enterConversation(cid: string) {
    if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE){
      if(new URL(this.page.url()).pathname==='/c/'+cid){await this.waitForWorkspaceReady();return;}
      const detail=await this.json('/runtime-api/v1/conversations/'+cid),title=detail.title||detail.conversation?.title;
      if(title){const entry=this.page.getByRole('complementary').getByRole('button',{name:title,exact:true});
        if(await entry.count()===1&&await entry.isVisible()){
          await entry.click();await expect.poll(()=>new URL(this.page.url()).pathname).toBe('/c/'+cid);await this.waitForWorkspaceReady();await this.record('native-conversation-ui-navigation',{cid,publishedSidebar:true,fullReload:false});return;
        }
      }
    }
    await this.page.goto(this.origin + '/c/' + cid, { waitUntil: 'domcontentloaded' }).catch(async () => {
      if (new URL(this.page.url()).pathname !== '/c/' + cid) throw new Prerequisite210('原会话导航未完成；保留原工程/任务，未重新提交业务动作');
      await this.record('conversation-navigation-loading', { cid, sameOriginalConversation: true, businessResubmitted: false });
    });
    await this.waitForWorkspaceReady();
  }
  async open(name?: string) {
    await this.waitForWorkspaceReady();
    if (new URL(this.page.url()).pathname.startsWith('/login')) throw new Prerequisite210('Chrome当前已跳转登录页，需恢复登录后沿原工程继续');
    if (!(await this.page.locator('.ed-project-trigger .ed-project-name').isVisible()))
      await this.page.getByRole('button', { name: '视频编辑器', exact: true }).click();
    const title = this.page.locator('.ed-project-trigger .ed-project-name');
    try { await expect(title).toBeVisible(); }
    catch (error) {
      if (await this.page.getByRole('region', { name: '欢迎使用 CinLink', exact: true }).isVisible())
        throw new Prerequisite210('Chrome登录已失效，需在测试窗口重新登录；没有执行目标导航');
      throw error;
    }
    // Conversation SSE can initially expose its loading shell and "空白工程".
    // Await the already-saved project; do not create or resubmit anything to recover loading.
    if (name) {
      if (process.env.CINLINK_ERYE210_EXPLICIT_PROJECT_RECOVERY === '1' && await title.textContent() !== name) {
        await this.record('explicit-saved-project-selection', { requestedName: name, previousName: await title.textContent(), newTaskSubmitted: false });
        await this.selectProject(name);
      }
      let reconnected = false;
      await expect.poll(async () => {
        const actual = await title.textContent();
        if (actual === name) return actual;
        const streamError = this.page.getByRole('alert').filter({ hasText: 'Conversation SSE timed out.' });
        const reconnect = streamError.getByRole('button', { name: '重试', exact: true });
        if (!reconnected && await reconnect.isVisible().catch(() => false)) {
          reconnected = true;
          await this.shot('preparation-conversation-stream-timeout');
          await this.record('preparation-stream-reconnect', { projectName: name, conversation: new URL(this.page.url()).pathname,
            reason: 'Conversation SSE timed out.', action: '页面会话连接重试一次；未点击Agent发送、生成或导出' });
          await reconnect.click();
        }
        return actual;
      }, { timeout: 90_000, intervals: [250, 500, 1000] }).toBe(name);
    } else {
      let reconnected = false;
      await expect.poll(async () => {
        const actual = await title.textContent();
        if (actual && actual !== '空白工程') return true;
        if (await this.page.getByRole('button', { name: '选择媒体', exact: true }).isVisible().catch(() => false)) return true;
        const retry = this.page.getByRole('alert').filter({ hasText: 'Conversation SSE timed out.' }).getByRole('button', { name: '重试', exact: true });
        if (!reconnected && await retry.isVisible().catch(() => false)) { reconnected = true; await this.shot('preparation-empty-editor-stream-timeout'); await retry.click(); }
        return false;
      }, { timeout: 90_000, intervals: [250, 500, 1000] }).toBe(true);
    }
  }
  async copy(wid: string, id: string, seed: Json, cid?: string) {
    const resumeMap = process.env.CINLINK_ERYE210_OWNED_PREPARATION_RESUME_MAP;
    const original = resumeMap ? JSON.parse(await readFile(resumeMap, 'utf8'))[id] : null;
    if (original) {
      if ((original.targetStepsExecuted !== false && !(id === '001' && original.readOnlyNavigationContinuation === true) && !(id==='032'&&original.analysisContinuation===true&&original.targetRemovalNotApplied===true)) || !original.pid || !original.cid || !original.name)
        throw new Prerequisite210('工程准备续验缺少目标尚未执行的明确检查点，不自动重放');
      await this.get(original.pid);
      const f = { pid: original.pid, cid: original.cid, name: original.name };
      this.prepared[id] = f; await this.record(id + '-location', f);
      await this.record(id + '-preparation-continuation', { ...f, originalWorkspaceId: original.workspaceId,
        sourceBatch: original.sourceBatch, createdNewProject: false, targetStepsPreviouslyExecuted: original.targetStepsExecuted,
        readOnlyNavigationContinuation: original.readOnlyNavigationContinuation === true });
      await this.enterConversation(f.cid);
      if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE){await this.open();if(await this.page.locator('.ed-project-name').innerText()!==f.name)await this.selectProject(f.name);}
      else await this.open(f.name); return f;
    }
    const conversation = cid ? { cid } : await this.createConversation(wid, id);
    let pid = randomUUID();const content = structuredClone(seed.content);
    delete content.media_context;
    content.project_id = pid; content.name = `ERYE210-${id}-${pid.slice(0, 8)}`;
    // Real cleanup data can be used as a fixture, with its baseline bound to this new project.
    if (content.cleanup_analysis?.baseline_content) content.cleanup_analysis.baseline_content.project_id = pid;
    if(process.env.CINLINK_ERYE210_HOSTED_CLIENT==='1'){
      const original=await this.get(seed.project_id);if(JSON.stringify(original.content)!==JSON.stringify(seed.content))throw new Prerequisite210('新版副本准备仅支持已保存的真实基线；调用方有未应用的内容变更，不能忽略');
      await this.page.evaluate(async({modulePath,sourceId,pid,cid,name})=>{const service=(await import(modulePath)).s,source=await service.detail(sourceId),copy=structuredClone(source.content);copy.project_id=pid;copy.name=name;return service.save({project_id:pid,conversation_id:cid,base_revision:0,operation_id:crypto.randomUUID(),content:copy});},{modulePath:process.env.CINLINK_ERYE210_SNAPSHOT_MODULE!,sourceId:seed.project_id,pid,cid:conversation.cid,name:content.name});
    }
    else await this.json('/cloud-tool-api/v1/editor/projects/save', { project_id: pid, conversation_id: conversation.cid,
      operation_id: randomUUID(), base_revision: 0, content }, 'post');
    const f = { cid: conversation.cid, pid, name: content.name };
    this.prepared[id] = f; await this.record(id + '-location', f);
    if (cid) {
      // A newly saved project does not replace the conversation's current selection. Keep PA's
      // in-page view memory and explicitly choose the new PB through the real project picker.
      if (new URL(this.page.url()).pathname !== '/c/' + cid) await this.enterConversation(cid);
      await this.open(); await this.selectProject(f.name);
    } else {
      await this.enterConversation(f.cid);
      if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE){await this.open();if(await this.page.locator('.ed-project-name').innerText()!==f.name)await this.selectProject(f.name);await this.record(id+'-native-copy-selection',{pid:f.pid,name:f.name,phase:'preparation only',usedPublishedProjectPicker:true});}
      else await this.open(f.name);
    }
    return f;
  }
  async unchanged(pid: string, before: Json) {
    const after = await this.get(pid);
    expect(after.project_id).toBe(before.project_id);
    expect(after.revision).toBe(before.revision);
    expect(after.content).toEqual(before.content);
    return after;
  }
  async credits() {
    const sidebar = this.page.getByRole('complementary');
    const account = sidebar.locator('button.workspace-account-main');
    const profile = await account.count() === 1 ? account : sidebar.getByRole('button').filter({ hasText: /Free|Pro|Plus/ }).last();
    await profile.click();
    const menu = this.page.getByRole('menu', { name: '账户菜单' });
    await expect(menu).toBeVisible();
    await expect(menu).toContainText(/积分\s*[\d,]+/, { timeout: 30000 });
    const text = await menu.innerText();
    const credit = text.match(/积分\s*([\d,]+(?:\.\d+)?)/);
    await this.page.keyboard.press('Escape');
    await expect(this.page.getByRole('menu', { name: '账户菜单' })).toBeHidden();
    if (!credit) throw new Prerequisite210('账户菜单当前未显示可读取的积分，不能伪造余额');
    return '积分' + credit[1].replace(/,/g, '');
  }
  async selectProject(name: string) {
    await this.page.locator('.ed-project-trigger').click();
    await this.page.getByRole('dialog', { name: '选择工程', exact: true }).getByRole('button').filter({ hasText: name }).click();
    await expect(this.page.locator('.ed-project-trigger .ed-project-name')).toHaveText(name);
  }
  async uploadToChat(videoPath: string) {
    // Current composer uploads its attachment when the one original prompt is sent.
    // Observe the real selected draft instead of waiting for an upload before Send.
    const draft = this.page.getByRole('listitem', { name: 'E196-A.mp4 00:20', exact: true });
    if (await draft.count() !== 1) await this.page.locator('.workspace-composer-shell input[type=file]').setInputFiles(videoPath);
    await expect(draft).toHaveCount(1, { timeout: 60000 });
    await this.record('source-draft-attachment', { filename: 'E196-A.mp4', seconds: 20, draftSelected: true, uploadedBeforeSendClaimed: false });
  }
  async agentPreparation(id: '003' | '005', cid: string, prompt = prompts210[id]) {
    await this.record(id + '-preparation-prompt', { prompt });
    await appendPromptText(this.page, prompt);
    await this.record(id + '-submission-attempt', { cid, attemptedAt: new Date().toISOString(), accepted: false });
    const submit = await submitCurrentPrompt(this.page); // Exactly one initial submission, never retry.
    await this.record(id + '-submission', { runId: submit.runId, status: submit.status, submitRequests: submit.submitRequests });
    const answered = new Set<string>();
    const deadline = Date.now() + 480_000;
    while (Date.now() < deadline) {
      const body = await this.messages(cid);
      const assistant = (body.messages || []).filter((m: Json) => m.role === 'assistant').at(-1);
      if (assistant) {
        const status = String(assistant.status || '').toLowerCase();
        if (/failed|error|cancelled/.test(status)) throw new Prerequisite210(`准备任务${submit.runId} ${status}，未重试`);
        if (/completed|succeeded|^done$/.test(status)
          || (id === '005' && await this.page.getByRole('button', { name: '审阅剪辑', exact: true }).isVisible())) {
          await this.record(id + '-preparation-result', { runId: submit.runId, status,
            resultFiles: (assistant.result_files || []).map((f: Json) => ({ fileId: f.file_id || f.cloud_file_id, name: f.name || f.filename })) });
          return assistant;
        }
      }
      const form = this.page.locator('.node-clarification:visible, .clarification-card:visible').first();
      if (await form.count()) {
        // Only fill explicitly configured answers; never pick an arbitrary source or default option.
        const answers = JSON.parse(process.env.CINLINK_ERYE210_CLARIFICATION_ANSWERS || '{}');
        const text = await form.innerText();
        for (const [label, value] of Object.entries(answers)) {
          const input = form.getByLabel(label, { exact: true });
          if (!(await input.count())) continue;
          if (await input.evaluate(e => e.tagName === 'SELECT')) await input.selectOption(String(value));
          else await input.fill(String(value));
        }
        const key = text + JSON.stringify(answers);
        if (!Object.keys(answers).length || answered.has(key))
          throw new Prerequisite210('出现未配置/未解决的补槽；请在Chrome填写后使用原任务续跑，禁止重复提交');
        await this.record(id + '-clarification', { text, answers });
        await this.shot(id + '-clarification-filled');
        await form.getByRole('button', { name: /^(提交|Submit)$/ }).click(); answered.add(key);
      }
      // Analysis confirmation is deliberately left waiting for human review in 005.
      if (id === '003') {
        const confirmation = this.page.locator('.node-plan-review__actions button').filter({ hasText: /^(提交|Submit)$/ });
        if (await confirmation.isVisible() && !answered.has('plan')) { await confirmation.click(); answered.add('plan'); }
      }
      await this.page.waitForTimeout(2000);
    }
    throw new Prerequisite210(`准备任务${submit.runId}未在等待时间内结束；保留原任务，禁止重发`);
  }
}
