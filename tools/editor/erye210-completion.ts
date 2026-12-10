import { randomUUID, createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { expect, type Locator, type Route } from '@playwright/test';
import { Navigation210, rails210 } from './erye210.js';
import { block210, seed210, workspace210, reopen210, editCaption210 } from './erye210-runner.js';
import { submitCurrentPrompt, findStringField } from '../../src/workspace.js';
import { verify050OriginalHistory } from './erye210-continuations.js';
import { clickNativeExport210 } from './erye210-native-export.js';
import {nativeProtocolMark210,waitNativeReceipt210,readActualBrowserFile210,nativeEditorTasks210} from './erye210-native-protocol.js';
import {native054,nativeSourceCaption210} from './erye210-native-caption-cases.js';
type Json = Record<string, any>;
const originalC1 = 'Efforts to sabotage our healthcare by filing a formal';
export const media210 = (p: Json) => p.content.tracks.filter((t: Json) => ['video', 'audio'].includes(t.type) && t.clips.length)
  .map((t: Json) => ({ type: t.type, role: t.role || '', muted: !!t.muted, offset: t.offset_sec || 0,
    clips: t.clips.map((c: Json) => ({ file: c.file_id, start: c.timeline_start_sec, in: c.source_in_sec, out: c.source_out_sec, rate: c.playback_rate, volume: c.volume })) }));
const undo = (n: Navigation210) => n.page.getByRole('button', { name: '撤销', exact: true });
const redo = (n: Navigation210) => n.page.getByRole('button', { name: '重做', exact: true });
const saveText = async (input: Locator, text: string) => { await input.fill(text); await input.blur(); };

export async function oldVoice210(n: Navigation210, id: string) {
  const s = structuredClone(await seed210(n, 'VOICE')); delete s.content.voiceover_sources;
  // Prepare the two original voices in this project through the published UI.
  // Copying legacy audio while discarding its script projection is not a valid native baseline.
  s.content.dubbing = [];
  s.content.tracks = s.content.tracks.filter((t: Json) => !(t.type === 'audio' && t.role === 'dubbing'));
  const f = await n.copy(workspace210(), id, s); await n.choose('配音');
  await n.page.getByRole('button', { name: '创建配音', exact: true }).click();
  await expect.poll(async () => (await n.get(f.pid)).content.dubbing?.filter((d: Json) => d.audio_state === 'ready' && d.audio_file_id).length || 0, { timeout: 180000 }).toBe(2);
  const input = n.page.getByRole('textbox', { name: '第 1 句配音文案', exact: true });
  await expect(input).toHaveValue('欢迎使用 CinLink。', { timeout: 60000 });
  await reopen210(n, f, '配音'); await expect(input).toBeEnabled();
  const before = await n.get(f.pid);
  await n.record('017-native-baseline-private', before);
  if (before.content.dubbing?.filter((d: Json) => d.audio_state === 'ready' && d.audio_file_id).length !== 2) block210('缺少两句真实已就绪配音基线');
  return { f, before, input };
}

export async function case017(n: Navigation210) {
  const {native017}=await import('./erye210-native-voice-cases.js');await native017(n);
}

export async function backgroundSeed210(n: Navigation210) {
  const s = structuredClone(await seed210(n));
  const projectId=process.env.CINLINK_ERYE210_INDEPENDENT_AUDIO_PROJECT_ID;
  const fileId=process.env.CINLINK_ERYE210_INDEPENDENT_AUDIO_FILE_ID;
  const v=projectId?await n.get(projectId):await seed210(n,'VOICE');
  const clip=v.content.tracks.filter((t:Json)=>t.type==='audio').flatMap((t:Json)=>t.clips).find((c:Json)=>fileId?c.file_id===fileId:!!c.file_id);
  if (!clip) block210('缺少本账号真实可用的独立WAV音频，未伪造媒体');
  const a = { ...structuredClone(clip), clip_id: randomUUID(), timeline_start_sec: 22, volume: 1 }; delete a.speech_source;
  const trackId = randomUUID();
  s.content.tracks.push({ track_id: trackId, type: 'audio', role: 'background', muted: false, offset_sec: 0, linked_video_track_id: null, clips: [a] });
  return { s, trackId, clipId: a.clip_id, fileId: a.file_id };
}
async function selectClip(n: Navigation210, target: Locator, shift = false) {
  await expect(target).toHaveCount(1); await expect(target).toBeVisible(); const box = await target.boundingBox();
  if (!box) block210('目标片段不可见，未选择其他对象');
  await target.click({ position: { x: box!.width / 4, y: Math.max(2, box!.height - 4) }, modifiers: shift ? ['Shift'] : [] });
}
export async function case019(n: Navigation210) {
  const { s, trackId } = await backgroundSeed210(n); const f = await n.copy(workspace210(), '019-v3', s);
  const first = n.page.locator('.ed-timeline-clip').filter({ hasText: originalC1 });
  const audio = n.page.locator(`.ed-track-row[data-track-id="${trackId}"] .ed-timeline-clip`);
  await n.choose('字幕'); const before = await n.get(f.pid);
  const originalText = await n.page.locator('.ed-caption-text').allTextContents();
  await selectClip(n, first); await selectClip(n, audio, true);
  await expect(n.page.locator('.ed-timeline-clip.is-selected')).toHaveCount(2); await n.shot('019-two-legal-targets');
  await n.page.locator('.ed-timeline').press('Delete');
  await expect(first).toHaveCount(0); await expect(audio).toHaveCount(0); const after = await n.get(f.pid);
  await n.shot('019-after-delete');
  expect.soft(media210(after)).toEqual(media210(before).filter((t: Json) => t.type !== 'audio' || !t.clips.some((c: Json) => c.file === s.content.tracks.find((t: Json) => t.track_id === trackId).clips[0].file_id)));
  await n.choose('字幕'); expect.soft(await n.page.locator('.ed-caption-text').allTextContents()).toEqual(originalText.filter(t => t !== originalC1));
  await undo(n).click(); await expect(first).toHaveCount(1); await expect(audio).toHaveCount(1);
  const restored = await n.get(f.pid); expect.soft(media210(restored)).toEqual(media210(before));
  for (const module of rails210) await n.choose(module);
  await reopen210(n, f, '字幕'); expect(await n.page.locator('.ed-caption-text').allTextContents()).toEqual(originalText);
  n.checks.push({ stage: 'legal-mixed-delete-undo', beforeMedia: media210(before), deletedMedia: media210(after), restoredMedia: media210(restored), selectedCount: 2, restrictedDeleteCovered: false });
  await n.shot('019-one-undo-restored');
}

export async function case050(n: Navigation210) {
  if (process.env.CINLINK_ERYE210_050_VERIFY_DIR) return verify050OriginalHistory(n, process.env.CINLINK_ERYE210_050_VERIFY_DIR);
  const f = await n.copy(workspace210(), '050', await seed210(n, 'WATERMARK')); const before = await n.get(f.pid);
  for (const module of rails210) {
    await n.choose(module); await expect(n.page.locator('.ed-project-trigger')).toBeVisible();
    await expect(undo(n)).toBeVisible(); await expect(redo(n)).toBeVisible();
    await expect(n.page.getByRole('button', { name: /^(导出|Export)$/ })).toBeVisible();
  }
  await saveText(await editCaption210(n, originalC1), '全局历史050'); await n.choose('水印'); await n.sub('文字水印');
  const mark = n.page.locator('.ed-watermark-panel textarea'); const oldMark = before.content.watermarks.text.text;
  await saveText(mark, '全局水印050');
  await expect(n.page.locator('.ed-save-status')).toHaveText('已同步'); await expect(mark).toHaveValue('全局水印050'); await n.shot('050-two-module-edits');
  await n.choose('媒体'); await undo(n).click();
  await n.choose('水印'); await n.sub('文字水印'); await expect(mark).toHaveValue(oldMark); await expect(n.page.locator('.ed-save-status')).toHaveText('已同步'); await n.shot('050-first-undo-restored-watermark');
  await undo(n).click(); await n.choose('字幕'); await expect(n.page.locator('.ed-inspector').getByRole('button', { name: originalC1, exact: true })).toBeVisible();
  await redo(n).click(); await expect(n.page.locator('.ed-inspector').getByRole('button', { name: '全局历史050', exact: true })).toBeVisible();
  await redo(n).click(); await n.choose('水印'); await n.sub('文字水印'); await expect(mark).toHaveValue('全局水印050'); await expect(n.page.locator('.ed-save-status')).toHaveText('已同步');
  await reopen210(n, f, '字幕'); await expect(n.page.locator('.ed-inspector').getByRole('button', { name: '全局历史050', exact: true })).toBeVisible();
  const after = await n.get(f.pid); expect(media210(after)).toEqual(media210(before));
  await n.choose('水印'); await n.sub('文字水印'); await expect(mark).toHaveValue('全局水印050');
  n.checks.push({ stage: 'global-history', operations: ['caption', 'watermark', 'undo-watermark', 'undo-caption', 'redo-caption', 'redo-watermark'], oldMark, finalMark: await mark.inputValue(), mediaUnchanged: true });
  await n.shot('050-redone-and-reopened');
}

export async function case053(n: Navigation210) {
  const f = await n.copy(workspace210(), '053', await seed210(n)); const before = await n.get(f.pid);
  const original = n.page.viewportSize() || { width: 1800, height: 1000 };
  try {
    for (const size of [{ width: 1024, height: 768 }, { width: 1280, height: 900 }]) {
      await n.page.setViewportSize(size); await n.choose('媒体'); await n.rail('媒体').focus();
      for (let i = 0; i < rails210.length; i++) {
        const rail = n.rail(rails210[i]); await expect(rail).toBeVisible(); const box = await rail.boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(0); expect(box!.x + box!.width).toBeLessThanOrEqual(size.width + 1);
        if (i) { await n.page.keyboard.press('Tab'); await expect(rail).toBeFocused(); await n.page.keyboard.press('Enter'); await n.expectPanel(rails210[i]); }
      }
      const exportButton = n.page.getByRole('button', { name: /^(导出|Export)$/ }); await expect(exportButton).toBeVisible();
      await exportButton.focus(); await expect(exportButton).toBeFocused();
      n.checks.push({ stage: 'windows-narrow-keyboard', size, modules: rails210, exportFocused: true, macCovered: false }); await n.shot(`053-${size.width}-keyboard`);
    }
  } finally { await n.page.setViewportSize(original); }
  await n.choose('字幕'); await n.unchanged(f.pid, before); await n.shot('053-original-size-restored');
}

export async function case054(n:Navigation210){
  if(process.env.CINLINK_ERYE210_054_NATIVE_PREPARED_DIR)return native054(n,process.env.CINLINK_ERYE210_054_NATIVE_PREPARED_DIR);
  const folder=process.env.CINLINK_ERYE210_TRANSLATED_CASE_DIR,translatedProject=process.env.CINLINK_ERYE210_TRANSLATED_PROJECT_ID;
  if(!folder&&!translatedProject)block210('未登记本轮真实完成的英语到中文翻译配音工程');
  const state=folder?JSON.parse(await readFile(path.join(folder,'011-agent-checkpoint.json'),'utf8')):{pa:{pid:translatedProject}};
  const resume=process.env.CINLINK_ERYE210_054_RESUME_DIR;
  const f=resume?JSON.parse(await readFile(path.join(resume,'054-location.json'),'utf8')):await n.copy(workspace210(),'054',await n.get(state.pa.pid));
  if(resume){n.prepared['054']=f;await n.enterConversation(f.cid);await n.open(f.name);}
  for(const module of rails210)await n.choose(module);await n.choose('字幕');
  const contentTab=n.page.locator('.ed-inspector').getByRole('button',{name:'字幕',exact:true});if(await contentTab.count())await contentTab.click();
  const p=await n.get(f.pid),zh=p.content.tracks.find((t:Json)=>t.type==='subtitle'&&t.clips.some((c:Json)=>/^zh/.test(c.language))),en=p.content.tracks.find((t:Json)=>t.type==='subtitle'&&t.clips.some((c:Json)=>c.language==='en'));
  if(!zh||!en)block210('真实结果缺少可辨认的英语和中文字幕通道');
  const cue=zh.clips[0],binding=cue.bindings[0],enCue=en.clips[0];
  const cells=(id:string)=>n.page.locator(`.ed-caption-text[data-file-id="${id}"]`);
  const sourceTexts=await cells(enCue.file_id).allTextContents(),chineseTexts=await cells(cue.file_id).allTextContents();
  expect(sourceTexts.length).toBeGreaterThan(1);expect(chineseTexts.length).toBeGreaterThan(1);
  const preview=n.page.locator('[aria-label="工程实时预览"]'),normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  const seek=n.page.getByRole('slider',{name:'预览播放进度',exact:true});await seek.fill('1');
  const both=async(chinese:string)=>{await expect.poll(async()=>{const t=normalize(await preview.innerText());return t.includes(normalize(sourceTexts[0]))&&t.includes(normalize(chinese));}).toBe(true);};
  let available=0;
  for(const track of[zh,en]){
    const control=n.page.locator(`.ed-track-row[data-track-id="${track.track_id}"]`).getByRole('button',{name:/隐藏$|显示$/});
    if(!await control.count())continue;available++;await expect(control).toHaveCount(1);
    if((await control.getAttribute('aria-label'))?.endsWith('隐藏')){await control.click();await expect(control).toHaveAttribute('aria-label',/显示$/);}
    await control.click();await expect(control).toHaveAttribute('aria-label',/隐藏$/);
  }
  if(!available)block210('本工程未显示实际可用的字幕显示控件，不以接口强制设置代替页面操作');
  await both(chineseTexts[0]);const before=await n.get(f.pid);await n.record('054-original-bilingual-before-private',{f,before,sourceTexts,chineseTexts,visibleControls:available});await n.shot('054-explicit-bilingual-visible');
  for(const module of rails210)await n.choose(module);await n.choose('字幕');if(await contentTab.count())await contentTab.click();await both(chineseTexts[0]);
  expect(await cells(enCue.file_id).allTextContents()).toEqual(sourceTexts);expect(await cells(cue.file_id).allTextContents()).toEqual(chineseTexts);
  const target=n.page.locator(`.ed-caption-text[data-file-id="${cue.file_id}"][data-block-id="${binding.block_id}"]`);await target.click();await saveText(n.page.getByRole('textbox',{name:'字幕文本',exact:true}),'双语独立编辑054');await expect(n.page.locator('.ed-save-status')).toHaveText('已同步');await n.shot('054-Chinese-edit-saved');
  await reopen210(n,f,'字幕');if(await contentTab.count())await contentTab.click();await seek.fill('1');await both('双语独立编辑054');
  expect(await cells(enCue.file_id).allTextContents()).toEqual(sourceTexts);expect(await cells(cue.file_id).allTextContents()).toEqual(['双语独立编辑054',...chineseTexts.slice(1)]);
  const after=await n.get(f.pid);expect(media210(after)).toEqual(media210(before));
  n.checks.push({stage:'explicit-bilingual-kept',sourceFile:enCue.file_id,targetFile:cue.file_id,editedText:'双语独立编辑054',visibleControls:available,bothLanguagesVerifiedInActualPreview:true,allEnglishAndOtherChineseUnchanged:true,audioUnchanged:true,firstTranslationDefaultsCovered:false,physicalTwoRowsRequired:false});await n.shot('054-independent-edit-reopened');
}

export async function case051(n: Navigation210) {
  const resume = process.env.CINLINK_ERYE210_051_RESUME_DIR;
  let state: Json; const checkpoint = path.join(resume || n.out, '051-checkpoint.json');
  if (!resume && existsSync(checkpoint)) block210('051本批已有检查点，请核对原任务并沿检查点续验，禁止覆盖或重复发送');
  if (resume) {
    state = JSON.parse(await readFile(checkpoint, 'utf8')); n.prepared['051'] = state.f;
    await n.enterConversation(state.f.cid); await n.open(state.f.name); await n.choose('字幕');
  } else {
    const prepared = await backgroundSeed210(n); prepared.s.content.tracks.find((t: Json) => t.track_id === prepared.trackId).clips[0].timeline_start_sec = 0;
    const f = await n.copy(workspace210(), '051', prepared.s); await n.choose('字幕');
    const before = await n.get(f.pid);
    const prompt = '只将当前工程中从0秒开始、音量100%的独立背景音轨降低6dB一次。保留音轨位置、原视频、原声、字幕和配音，不导出。';
    state = { f, before, trackId: prepared.trackId, prompt, attemptedAt: new Date().toISOString(), samples: [] };
    await n.record('051-checkpoint', state); await n.page.locator('#workspace-prompt').fill(prompt); await n.shot('051-prompt-captions');
    state.submission = await submitCurrentPrompt(n.page); await n.record('051-checkpoint', state);
    expect(state.submission.httpStatus).toBeGreaterThanOrEqual(200);expect(state.submission.httpStatus).toBeLessThan(300); expect(state.submission.submitRequests).toBe(1);
  }
  if (!state.submission?.runId) block210('051提交状态未知，请核对原会话，禁止重发');
  const deadline = Date.now() + 480000; let assistant: Json | undefined;
  while (Date.now() < deadline) {
    const body = await n.messages(state.f.cid);
    assistant = body.messages?.find((m: Json) => m.role === 'assistant' && m.run_id === state.submission.runId);
    const view = await n.state(); state.samples.push({ at: Date.now(), status: assistant?.status, view });
    await writeFile(checkpoint, JSON.stringify(state, null, 2));
    if (/done|completed|failed|error|cancelled/.test(assistant?.status || '')) break;
    const confirmation = n.page.locator('.node-plan-review__actions button').filter({ hasText: /^(提交|Submit)$/ });
    if (await confirmation.count() === 1 && await confirmation.isVisible() && await confirmation.isEnabled()) {
      const planText = await confirmation.locator('xpath=../..').innerText();
      state.confirmedPlans ||= [];
      if (!state.confirmedPlans.includes(planText)) {
        state.confirmedPlans.push(planText); await writeFile(checkpoint, JSON.stringify(state, null, 2));
        await n.shot('051-confirm-plan'); await confirmation.click();
      }
    }
    const clarification = n.page.locator('.node-clarification:visible, .clarification-card:visible');
    if (await clarification.count()) {
      await n.record('051-clarification', { text: await clarification.innerText() }); await n.shot('051-clarification');
      block210('051出现原任务补槽：按唯一独立背景音轨、降低6dB填写后沿检查点继续，禁止重新发送');
    }
    await n.page.waitForTimeout(2000);
  }
  await n.record('051-terminal-private', { runId: state.submission.runId, assistant });
  if (!/done|completed/.test(assistant?.status || '')) {
    await n.record('051-terminal', { status: assistant?.status, error: assistant?.error_msg });
    if (/failed|error|cancelled/.test(assistant?.status || '')) expect(assistant?.status, '明确降低背景音量任务应成功').toMatch(/done|completed/);
    block210('051原任务仍未完成，保留原任务检查点，不重发');
  }
  const after = await n.get(state.f.pid); const bg = after.content.tracks.find((t: Json) => t.track_id === state.trackId);
  await n.shot('051-after-agent');
  n.checks.push({ stage: 'agent-background-volume', runId: state.submission.runId, before: state.before.content.tracks.find((t: Json) => t.track_id === state.trackId), after: bg, status: assistant!.status, view: await n.state() });
  expect.soft(bg?.clips[0].volume, '按页面音量精度核验约50%（-6dB）').toBeCloseTo(Math.pow(10, -6 / 20), 2);
  const withoutVolume = (t: Json) => ({ ...t, clips: t.clips.map(({ volume, ...clip }: Json) => clip) });
  if (bg) expect.soft(withoutVolume(bg)).toEqual(withoutVolume(state.before.content.tracks.find((t: Json) => t.track_id === state.trackId)));
  expect.soft(after.content.tracks.filter((t: Json) => t.track_id !== state.trackId)).toEqual(state.before.content.tracks.filter((t: Json) => t.track_id !== state.trackId));
  expect.soft(state.samples.every((x: Json) => x.view.name === state.f.name && x.view.module.includes('字幕')), 'Agent执行不得抢占Captions').toBe(true);
  await n.selectProject(state.f.name);
  const target = n.page.locator(`.ed-track-row[data-track-id="${state.trackId}"] .ed-timeline-clip`);
  await selectClip(n, target); const volume = target.getByRole('slider', { name: '调整片段音量', exact: true }); await expect(volume).toBeVisible();
  await volume.hover();
  const ariaValue = await volume.getAttribute('aria-valuenow');
  n.checks.push({ stage: 'explicit-volume-location', control: '音频轴上可上下拖拽的音量线', ariaValue, readOnly: true, manualDragPerformed: false, project: state.f });
  expect.soft(Number(ariaValue), '音量线应显示约50%').toBeCloseTo(Math.pow(10, -6 / 20) * 100, 0);
  await n.shot('051-real-volume-control');
}

async function nativeBackgroundHalf(n: Navigation210, trackId: string, pid: string) {
  const target = n.page.locator(`.ed-track-row[data-track-id="${trackId}"] .ed-timeline-clip`);
  await selectClip(n, target); const slider = target.getByRole('slider', { name: '调整片段音量', exact: true });
  await expect(slider).toBeVisible(); await slider.focus(); for (let i = 0; i < 10; i++) await slider.press('ArrowDown');
  await expect(slider).toHaveAttribute('aria-valuenow', '50');
  await expect.poll(async () => (await n.get(pid)).content.tracks.find((t: Json) => t.track_id === trackId).clips[0].volume).toBe(.5);
}
const execute = promisify(execFile);
async function sourceLevelFor052(n:Navigation210,prepared:Json,restore=false){
 const current=await n.get(prepared.f.pid);
 if(!restore){
  const tracks=current.content.tracks.filter((t:Json)=>t.type==='audio'&&t.role==='source');if(tracks.length!==1||tracks[0].clips.length!==1)block210('052源人声音轨无法唯一核对，未改其他音轨');
  prepared.analysisSource={trackId:tracks[0].track_id,muted:!!tracks[0].muted,volume:tracks[0].clips[0].volume??1};await n.record('checkpoint',prepared);
 }
 const original=prepared.analysisSource;if(!original)return;
 const track=current.content.tracks.find((t:Json)=>t.track_id===original.trackId);if(!track)block210('052原源人声音轨不在当前工程，未改其他音轨');
 const row=n.page.locator(`.ed-track-row[data-track-id="${track.track_id}"]`);
 const muted=restore?original.muted:false;if(!!track.muted!==muted)await row.getByRole('button',{name:muted?/静音$/:/启用$/}).click();
 const clips=row.locator('.ed-timeline-clip');await expect(clips).toHaveCount(track.clips.length);
 for(let index=0;index<track.clips.length;index++){
  const target=clips.nth(index);await selectClip(n,target);const slider=target.getByRole('slider',{name:'调整片段音量',exact:true});await expect(slider).toBeVisible();await slider.focus();
  const wanted=Math.round((restore?original.volume:1)*100),start=Number(await slider.getAttribute('aria-valuenow'));for(let count=0;count<Math.ceil(Math.abs(wanted-start)/5);count++)await slider.press(wanted>start?'ArrowUp':'ArrowDown');await expect(slider).toHaveAttribute('aria-valuenow',String(wanted));
 }
 await expect(n.page.locator('.ed-save-status')).toHaveText('已同步');n.checks.push({stage:restore?'052-original-source-level-restored':'052-original-source-enabled-for-analysis',original,analysisVolume:restore?original.volume:1});await n.shot(restore?'052-source-level-restored':'052-source-enabled-for-analysis');
}
export async function case052(n: Navigation210) {
  const resume = process.env.CINLINK_ERYE210_052_RESUME_DIR;
  // Loaded from an accepted-task checkpoint, or initialized before the first target operation below.
  let state!: Json; const checkpoint = path.join(resume || n.out, '052-checkpoint.json');
  if (resume) {
    state = JSON.parse(await readFile(checkpoint, 'utf8')); n.prepared['052'] = state.f;
    const priorResult=path.join(resume,'result.json');
    if(existsSync(priorResult))n.checks.push(...JSON.parse(await readFile(priorResult,'utf8')).checks||[]);
    const preparedFile=path.join(resume,'checkpoint.json');
    if(existsSync(preparedFile))n.caseWorkspaceId=JSON.parse(await readFile(preparedFile,'utf8')).workspaceId;
    n.checks.push({stage:'052-original-accepted-export-continuation',taskId:state.exportAccepted?.taskId,newAnalysisSubmitted:false,newGenerationSubmitted:false,newExportSubmitted:false});
    await n.enterConversation(state.f.cid); await n.open(state.f.name);
    if (!state.exportAccepted) block210('052检查点未确认原导出受理，先核对原任务；禁止自动重发');
  } else {
    const {voiceFixture}=await import('./erye210-current-five.js');
    const failedPreparation=process.env.CINLINK_ERYE210_052_PREPARED_RESUME_DIR;
    const completedGeneration=process.env.CINLINK_ERYE210_052_EXECUTION_RESUME_DIR;
    let prepared:Json;
    if(completedGeneration){
      prepared=JSON.parse(await readFile(path.join(completedGeneration,'checkpoint.json'),'utf8'));state=JSON.parse(await readFile(path.join(completedGeneration,'052-checkpoint.json'),'utf8'));expect(prepared.id).toBe('052');expect(state.phase).toBe('voice-regenerate-attempted');expect(prepared.regenerateAttempted).toBe(true);if(state.exportAccepted)block210('052原导出已受理，应沿导出检查点续验，不重做前置');
      n.prepared['052']=prepared.f;n.caseWorkspaceId=prepared.workspaceId;n.checks.push(...prepared.checks);await n.enterConversation(prepared.f.cid);await n.open(prepared.f.name);await n.record('checkpoint',prepared);n.checks.push({stage:'052-original-cleanup-and-generation-continuation',sourceBatch:path.basename(path.dirname(completedGeneration)),newAnalysisSubmitted:false,newGenerationSubmitted:false});
    }else if(failedPreparation){
      prepared=JSON.parse(await readFile(path.join(failedPreparation,'checkpoint.json'),'utf8'));const previous=JSON.parse(await readFile(path.join(failedPreparation,'052-checkpoint.json'),'utf8')),audit=JSON.parse(await readFile(path.join(failedPreparation,'052-muted-source-precondition-audit.json'),'utf8'));
      expect(prepared.id).toBe('052');expect(previous.phase).toBe('analysis-attempted');expect(audit.originalAnalysis.status).toBe('failed');expect(audit.originalAnalysis.error.message).toBe('工程目标音轨已静音');if(prepared.regenerateAttempted||previous.exportAccepted)block210('052已有配音再生成或导出受理，不按分析前置入口重做');
      n.prepared['052']=prepared.f;n.caseWorkspaceId=prepared.workspaceId;await n.enterConversation(prepared.f.cid);await n.open(prepared.f.name);await n.record('checkpoint',prepared);n.checks.push({stage:'052-original-failed-analysis-precondition-recovery',originalTask:audit.originalAnalysis.task_id,newTranslationSubmitted:false,backgroundUploadRepeated:false});
    }else prepared=await voiceFixture(n,'052',true);
    const {markNativeTargetStarted210}=await import('./erye210-restored-five.js');await markNativeTargetStarted210(n,prepared);const f=prepared.f;
    const {captureVoiceBaseline,regenerate}=await import('./erye210-current-five.js');
    if(!completedGeneration){
    state={f,trackId:prepared.bg.track,phase:'prepared',nativePreparationRun:prepared.runId};await n.record('052-checkpoint',state);
    if(process.env.CINLINK_ERYE210_EXECUTION_MODULE)await sourceLevelFor052(n,prepared);
    await n.choose('文稿'); await n.page.getByText('正在加载文稿…', { exact: true }).waitFor({ state: 'hidden', timeout: 45000 });
    const panel = n.page.locator('.ed-inspector').getByRole('region', { name: '文稿', exact: true });
    const analyze = panel.getByRole('button', { name: /^(重新分析|去除口水词|Remove filler words)$/ }); await expect(analyze).toHaveCount(1);
    state.phase = 'analysis-attempted'; await n.record('052-checkpoint', state); await analyze.click();
    const detect = panel.getByRole('button', { name: '口水词与停顿', exact: true }); await expect(detect).toBeEnabled({ timeout: 240000 });
    if (await detect.getAttribute('aria-expanded') !== 'true') await detect.click();
    const boxes = panel.getByRole('checkbox'); await expect(boxes).toHaveCount(2); await boxes.nth(0).uncheck(); await boxes.nth(1).check();
    const threshold = panel.getByRole('spinbutton', { name: /最短停顿/ }); await threshold.fill('0.8'); await threshold.blur();
    const count = await panel.locator('[data-token-id].is-pause.is-candidate').count(); if (!count) block210('052真实分析无可用停顿候选，不编造范围');
    const before = await n.get(f.pid); await panel.getByRole('button', { name: '移除', exact: true }).click();
    await expect.poll(async () => (await n.get(f.pid)).content.tracks.filter((t: Json) => t.type === 'video').flatMap((t: Json) => t.clips).reduce((a: number, c: Json) => a + (c.source_out_sec - c.source_in_sec) / c.playback_rate, 0)).toBeLessThan(20);
    const cleaned = await n.get(f.pid); await n.shot('052-cleaned');
    state.phase = 'cleaned'; state.cleanup = { count, before: media210(before), after: media210(cleaned) }; await n.record('052-checkpoint', state);
    if(process.env.CINLINK_ERYE210_EXECUTION_MODULE)await sourceLevelFor052(n,prepared,true);
    await captureVoiceBaseline(n,prepared);state.phase='voice-regenerate-attempted';await n.record('052-checkpoint',state);
    }
    await regenerate(n,prepared,'Welcome to CinLink.');
    await n.shot('052-voice-ready'); await nativeBackgroundHalf(n, state.trackId, f.pid); await n.shot('052-background-half');
    // Distinct visible markers let the downloaded video prove the accepted export snapshot.
    await n.choose('水印');
    if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE){const enable=n.page.getByLabel('启用水印',{exact:true});if(await enable.count())await enable.check();}
    await n.sub('文字水印'); await saveText(n.page.locator('.ed-watermark-panel textarea'), 'BEFORE052');
    await expect.poll(async () => (await n.get(f.pid)).content.watermarks.text?.text).toBe('BEFORE052');
    state.beforeExport = await n.get(f.pid); state.phase = 'export-attempted'; await n.record('052-checkpoint', state);
    const nativeModule=process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE,mark=nativeModule?await nativeProtocolMark210(n.page,nativeModule):0;
    const executionModule=process.env.CINLINK_ERYE210_EXECUTION_MODULE,known=executionModule?(await nativeEditorTasks210(n.page,nativeModule!,f.pid,'export.video')).map((t:Json)=>t.task_id):[];
    const response = executionModule?null:nativeModule?waitNativeReceipt210(n.page,mark,{bodyIncludes:'export',projectId:f.pid}):n.page.waitForResponse(r => {
      if (r.request().method() !== 'POST' || !new URL(r.url()).pathname.includes('/cloud-tool-api/mcp')) return false;
      const data = r.request().postData() || ''; return /editor_export|export\.video/.test(data);
    }, { timeout: 45000 });
    state.exportOptions = await clickNativeExport210(n, '052'); await n.record('052-checkpoint', state);
    if(executionModule){let task:Json|undefined;await expect.poll(async()=>{task=(await nativeEditorTasks210(n.page,nativeModule!,f.pid,'export.video')).find((t:Json)=>!known.includes(t.task_id));return !!task;},{timeout:15000}).toBe(true);state.exportAccepted={taskId:task!.task_id,task,at:Date.now(),source:'actual-page-execution-client'};}
    else{const receipt=await response!;const body=await receipt.json();state.exportAccepted={status:receipt.status(),body,taskId:findStringField(body,'task_id'),at:Date.now()};expect(receipt.ok()).toBe(true);}
    state.phase = 'export-accepted'; await n.record('052-checkpoint', state);
  }
  const f = state.f;
  if (!state.editedAfterExport) {
    const dialog=n.page.getByRole('dialog').filter({has:n.page.getByRole('heading',{name:'导出选项',exact:true})});
    if(await dialog.isVisible().catch(()=>false)){
      const close=dialog.getByRole('button',{name:/^关闭/}).last();
      if(!await close.isVisible())block210('052导出已受理但对话框无可见关闭入口，受理后继续编辑前置未形成；保留任务，不取消/重发');
      await close.click();
    }
    await n.choose('字幕');
    if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE){
      const field=n.page.locator('.ed-inspector').getByRole('textbox',{name:'原文',exact:true}).first();
      if(await field.isDisabled()){
        const task=await n.editorTask(f.pid,state.exportAccepted.taskId);
        state.editDuringExportUnavailable={taskId:task.task_id,status:task.status,disabled:true,observedAt:new Date().toISOString()};
        await writeFile(checkpoint,JSON.stringify(state,null,2));await n.record('052-edit-during-export-audit',state.editDuringExportUnavailable);await n.shot('052-edit-disabled-during-export');
        block210('052导出受理后字幕编辑被禁用，无法形成运行中继续编辑的前置；保留原导出任务，不取消或重发');
      }
      await saveText(await nativeSourceCaption210(n),'导出后新文052');
    }
    else{await n.page.locator('.ed-caption-text').first().click();const input=n.page.getByRole('textbox',{name:'字幕文本',exact:true});await saveText(input,'导出后新文052');}
    await n.choose('水印'); await n.sub('文字水印'); await saveText(n.page.locator('.ed-watermark-panel textarea'), 'AFTER052');
    await expect.poll(async () => (await n.get(f.pid)).content.watermarks.text.text).toBe('AFTER052');
    state.editedAfterExport = true; state.afterEdit = await n.get(f.pid); await writeFile(checkpoint, JSON.stringify(state, null, 2));
    await n.shot('052-edited-after-export-accepted');
    await n.page.getByRole('button', { name: '收起编辑区', exact: true }).click();
    await n.page.reload({ waitUntil: 'domcontentloaded' }); await n.page.locator('#workspace-prompt').waitFor({ timeout: 90_000 }); await n.open(f.name);
  }
  const deadline=Date.now()+480000;let file:Json|undefined;
  while(Date.now()<deadline){const task=await n.editorTask(f.pid,state.exportAccepted.taskId);await n.record('052-original-export-task-private',task);
    expect(task.status,'原导出任务应成功').not.toMatch(/failed|error|cancel/);
    if(/done|completed|succeeded/.test(task.status||'')){file=task.result?.files?.find((x:Json)=>x.kind==='video');if(file)break;}
    await n.page.waitForTimeout(2000);
  }
  if(!file)block210('052原导出尚未交付文件，保留受理检查点，不重新提交');
  await n.choose('字幕');if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE)await expect(await nativeSourceCaption210(n)).toHaveValue('导出后新文052');else await expect(n.page.locator('.ed-inspector').getByRole('button',{name:'导出后新文052',exact:true})).toBeVisible();
  const current=await n.get(f.pid);expect(current.content.watermarks.text.text).toBe('AFTER052');
  const mp4=path.join(resume||n.out,'052-export.mp4');const digest=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
  const cached=existsSync(mp4)&&state.result?.fileId===file.file_id&&digest(await readFile(mp4))===state.result.mp4Sha256;
  if(!cached){const asset=await n.editorTool('editor_asset_read_url',{file_id:file.file_id,ttl_sec:3600});expect(asset.file_id).toBe(file.file_id);await n.record('052-export-url-private',asset);if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE)await writeFile(mp4,await readActualBrowserFile210(n.page,asset.url));else{const response=await fetch(asset.url,{signal:AbortSignal.timeout(120000)});expect(response.ok).toBe(true);await writeFile(mp4,new Uint8Array(await response.arrayBuffer()));}}
  if(file.facts?.content_sha256)expect(digest(await readFile(mp4))).toBe(file.facts.content_sha256);
  const probe = await execute(process.env.CINLINK_FFPROBE || 'ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height', '-of', 'json', mp4]);
  const metadata = JSON.parse(probe.stdout); await n.record('052-export-probe', metadata);
  const renderedVideo = metadata.streams.find((s: Json) => s.codec_type === 'video');
  const selected=state.exportOptions?.resolution;
  const height=selected?({'480P':480,'720P':720,'1080P':1080,'4K':2160} as Record<string,number>)[selected.toUpperCase()]:state.beforeExport.content.canvas.height;
  expect(renderedVideo?.height).toBe(height);expect(Math.abs(renderedVideo.width/renderedVideo.height-state.beforeExport.content.canvas.width/state.beforeExport.content.canvas.height)).toBeLessThan(.02);
  expect(metadata.streams.some((s: Json) => s.codec_type === 'audio')).toBe(true);
  const expectedDuration = Math.max(...state.beforeExport.content.tracks.filter((t: Json) => t.type === 'video').flatMap((t: Json) => t.clips)
    .map((c: Json) => c.timeline_start_sec + (c.source_out_sec - c.source_in_sec) / c.playback_rate));
  expect(Math.abs(Number(metadata.format.duration) - expectedDuration)).toBeLessThan(.2);
  const frame = path.join(resume || n.out, '052-export-frozen-frame.png');
  await execute('ffmpeg', ['-y', '-v', 'error', '-ss', '1', '-i', mp4, '-frames:v', '1', frame]);
  state.result = { fileId: file.file_id, name: file.name, metadata, frame: '052-export-frozen-frame.png', expectedMarker: 'BEFORE052', currentMarker: 'AFTER052',
    mp4Sha256: digest(await readFile(mp4)), frameSha256: digest(await readFile(frame)) };
  await writeFile(checkpoint, JSON.stringify(state, null, 2));
  n.checks.push({ stage: 'cross-module-export', cleanup: state.cleanup, fileId: file.file_id, metadata, markerReviewRequired: true, currentMarker: 'AFTER052', expectedExportMarker: 'BEFORE052' });
  await n.shot('052-export-result-current-edit');
  const reviewFile = process.env.CINLINK_ERYE210_052_REVIEW_FILE || path.join(resume || n.out, '052-visual-review.json');
  if (!existsSync(reviewFile)) block210('052原导出已完成且后续编辑已保存；需审核归档原始视频帧为BEFORE052、未混入AFTER052，再沿原检查点完成，不重新导出');
  const review = JSON.parse(await readFile(reviewFile, 'utf8'));
  expect(review.frameSha256).toBe(state.result.frameSha256); expect(review.mp4Sha256).toBe(state.result.mp4Sha256);
  expect(review.marker).toBe('BEFORE052'); expect(review.afterMarkerAbsent).toBe(true);
  n.checks.push({ stage: 'export-snapshot-visual-review', ...review });
  if(state.editDuringExportUnavailable){
    n.checks.push({stage:'post-export-edit-only',originalExportTask:state.exportAccepted.taskId,editDuringExportUnavailable:state.editDuringExportUnavailable,concurrentEditBranchCovered:false});
    block210('052清理、首句配音、背景音量、原导出文件及导出完成后的编辑保存均已核验；导出运行中字幕编辑被禁用，无法覆盖受理后并行编辑与快照隔离，仍记Blocked');
  }
}
