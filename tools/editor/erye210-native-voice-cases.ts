import {audioPlaybackFacts210,subtitleBusinessFacts210} from './erye210-continuations.js';
import {expect, type Route} from '@playwright/test';
import type {Navigation210} from './erye210.js';
import {voicePreparation,markNativeTargetStarted210} from './erye210-restored-five.js';
import {captureVoiceBaseline, regenerate,assertFirstVoiceReplacement210} from './erye210-current-five.js';
import {block210,reopen210} from './erye210-runner.js';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {nativeProtocolMark210,setNativeClientAbort210,nativeClientAbortCount210,clearNativeClientAbort210,setExecutionSubmitAbort210,executionSubmitAbortCount210,clearExecutionSubmitAbort210,nativeEditorTasks210} from './erye210-native-protocol.js';
import {verifyNativeCaptionIsolation210} from './erye210-native-caption-cases.js';
type Json=Record<string,any>;
const voices=(p:Json)=>p.content.tracks.filter((t:Json)=>t.type==='audio'&&['dubbing','narration'].includes(t.role)).flatMap((t:Json)=>t.clips);
const captions=subtitleBusinessFacts210;

export async function native037(n:Navigation210){
 if(process.env.CINLINK_ERYE210_037_FINAL_VERIFY_DIR){
  const source=process.env.CINLINK_ERYE210_037_FINAL_VERIFY_DIR,s:Json=JSON.parse(await readFile(path.join(source,'checkpoint.json'),'utf8'));
  expect(s.id).toBe('037');expect(s.regenerateAttempted).toBe(true);expect(s.checks.some((c:Json)=>c.stage==='single-explicit-regeneration')).toBe(true);
  n.prepared['037']=s.f;n.checks.push(...s.checks);await n.enterConversation(s.f.cid);await n.open(s.f.name);await n.choose('配音');
  const text='欢迎回到 CinLink，这是第三十七条测试。';
  for(let i=0;i<s.originalTexts.length;i++)await expect(n.page.getByRole('textbox',{name:`第 ${i+1} 句配音文案`,exact:true})).toHaveValue(i? s.originalTexts[i]:text);
  const p=await n.get(s.f.pid),files=voices(p).map((c:Json)=>c.file_id),generated=s.checks.find((c:Json)=>c.stage==='single-explicit-regeneration').newFiles;
  assertFirstVoiceReplacement210(s.before,p);expect(generated.every((id:string)=>files.includes(id))).toBe(true);await verifyNativeCaptionIsolation210(n,s.before);
  n.checks.push({stage:'native-first-replacement-persisted',realSentenceCount:s.originalTexts.length,allOtherSentencesPreserved:true,captionsUnchanged:true,repeatedGeneration:false,sourceBatch:path.basename(path.dirname(source))});await n.record('checkpoint',{...s,checks:n.checks});await n.shot('037-original-generation-reopened-verified');return;
 }
 if(process.env.CINLINK_ERYE210_037_VERIFY_DIR)block210('检测到旧037历史续验参数；须只读核对原任务，不通过新原生前置入口重建');
 const s=await voicePreparation(n,'037');if(!s.oldIds)await captureVoiceBaseline(n,s);await markNativeTargetStarted210(n,s);
 const text='欢迎回到 CinLink，这是第三十七条测试。';
 const after=await regenerate(n,s,text);if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE)await verifyNativeCaptionIsolation210(n,s.before,s.captionBaseline);else expect(captions(after)).toEqual(captions(s.before));
 await reopen210(n,s.f,'配音');await expect(n.page.getByRole('textbox',{name:'第 1 句配音文案',exact:true})).toHaveValue(text);
 await expect(n.page.getByRole('textbox',{name:'第 2 句配音文案',exact:true})).toHaveValue(s.originalTexts[1]);
 n.checks.push({stage:'native-first-replacement-persisted',realSentenceCount:s.originalTexts.length,otherSentencesPreserved:true,captionsUnchanged:true});
 await n.record('checkpoint',{...s,checks:n.checks});await n.shot('037-native-generation-reopened');
}

export async function native017(n:Navigation210){
 if(process.env.CINLINK_ERYE210_017_VERIFY_DIR)block210('检测到旧017历史续验参数；须只读核对原任务，不通过新原生前置入口重建');
 const s=await voicePreparation(n,'017');if(!s.oldIds)await captureVoiceBaseline(n,s);await markNativeTargetStarted210(n,s);
 const input=n.page.getByRole('textbox',{name:'第 1 句配音文案',exact:true});
 const text='欢迎回到CinLink，这是第十七条测试。';let automatic=0;
 const watch=(r:import('@playwright/test').Request)=>{if(r.method()==='POST'&&/dubbing\.generate/.test(r.postData()||'')&&(r.postData()||'').includes(s.f.pid))automatic++;};
 n.page.on('request',watch);
 await input.fill(text);await input.blur();
 await expect(n.page.locator('.ed-save-status')).toHaveText('已同步');
 await n.choose('字幕');await n.choose('配音');await expect(input).toHaveValue(text);
 expect(voices(await n.get(s.f.pid)).map((c:Json)=>c.file_id).sort()).toEqual(voices(s.before).map((c:Json)=>c.file_id).sort());
 n.page.off('request',watch);expect(automatic,'保存配音稿不应自动生成声音').toBe(0);
 await n.shot('017-pending-old-voice');let aborted=0;
 const abort=async(route:Route)=>{const r=route.request();const data=r.postData()||'';
  if(!aborted&&r.method()==='POST'&&/dubbing\.generate/.test(data)&&data.includes(s.f.pid)){aborted++;await route.abort('internetdisconnected');}else await route.continue();};
 s.clientFailureAttemptedAt=new Date().toISOString();await n.record('checkpoint',s);
 const nativeModule=process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE;
 const executionModule=process.env.CINLINK_ERYE210_EXECUTION_MODULE,oldTasks=executionModule?await nativeEditorTasks210(n.page,nativeModule!,s.f.pid,'dubbing.generate'):[];
 if(executionModule)await setExecutionSubmitAbort210(n.page,executionModule,s.f.pid);
 else if(nativeModule){await nativeProtocolMark210(n.page,nativeModule);await setNativeClientAbort210(n.page,'dubbing',s.f.pid);}else await n.page.route('**/cloud-tool-api/mcp**',abort);
 const generate=nativeModule?input.locator('xpath=..').getByRole('button',{name:'重新生成这句配音',exact:true}):n.page.locator('.ed-voice-panel').getByRole('button',{name:/重新生成|生成配音|Regenerate|Generate voice/});
 try{await expect(generate).toHaveCount(1);await generate.click();await expect.poll(async()=>executionModule?aborted=await executionSubmitAbortCount210(n.page):nativeModule?aborted=await nativeClientAbortCount210(n.page):aborted).toBe(1);}
 finally{if(executionModule)await clearExecutionSubmitAbort210(n.page);else if(nativeModule)await clearNativeClientAbort210(n.page);else await n.page.unroute('**/cloud-tool-api/mcp**',abort);}
 if(executionModule)expect(await nativeEditorTasks210(n.page,nativeModule!,s.f.pid,'dubbing.generate'),'被阻断的提交不能产生已受理任务').toEqual(oldTasks);
 s.clientFailureInjection={aborted,actualClientBeforeSubmission:true,taskAccepted:false};await n.record('checkpoint',s);
 const errors=n.page.locator('.ed-voice-panel [role=alert]');await expect(errors).toBeVisible();
 expect(audioPlaybackFacts210(await n.get(s.f.pid))).toEqual(audioPlaybackFacts210(s.before));await expect(input).toHaveValue(text);
 n.checks.push({stage:'client-submit-error',aborted,error:await errors.innerText(),oldAudioPreserved:true,serverTaskAccepted:false});await n.shot('017-real-submission-error');
 // Explicit recovery after the request was locally rejected, never resubmit an accepted task.
 const after=await regenerate(n,s,text);if(process.env.CINLINK_ERYE210_NATIVE_CLIENT_MODULE)await verifyNativeCaptionIsolation210(n,s.before,s.captionBaseline);else expect(captions(after)).toEqual(captions(s.before));
 await reopen210(n,s.f,'配音');await expect(input).toHaveValue(text);
 await expect(n.page.getByRole('textbox',{name:'第 2 句配音文案',exact:true})).toHaveValue(s.originalTexts[1]);
 n.checks.push({stage:'explicit-recovery',realSentenceCount:s.originalTexts.length,otherSentencesPreserved:true,remoteExecutionFailureCovered:false});
 await n.record('checkpoint',{...s,checks:n.checks});await n.shot('017-recovered');
}
