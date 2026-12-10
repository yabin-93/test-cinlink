import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {expect} from '@playwright/test';
import type {Navigation210} from './erye210.js';
import {block210,reopen210} from './erye210-runner.js';
import {audioPlaybackFacts210} from './erye210-continuations.js';
type Json=Record<string,any>;
const synced=async(n:Navigation210)=>expect(n.page.locator('.ed-save-status')).toHaveText('已同步');
export async function nativeCaptionContent210(n:Navigation210){
 await n.choose('字幕');const tab=n.page.locator('.ed-inspector').getByRole('button',{name:'字幕',exact:true});if(await tab.count()&&await tab.getAttribute('aria-pressed')!=='true')await tab.click();
 const rows=n.page.getByRole('list',{name:'字幕列表',exact:true}).getByRole('listitem');await expect.poll(()=>rows.count(),{timeout:60000}).toBeGreaterThan(1);return rows;
}
export async function nativeCaptionFacts210(n:Navigation210){
 const rows=await nativeCaptionContent210(n);
 return rows.evaluateAll(es=>es.map(e=>({source:(e.querySelector('textarea[aria-label="原文"]')as HTMLTextAreaElement)?.value||'',translation:(e.querySelector('textarea[aria-label="译文"]')as HTMLTextAreaElement)?.value||'',time:e.querySelector('[aria-label="编辑字幕时间"]')?.textContent?.trim()||''})));
}
export async function nativeSourceCaption210(n:Navigation210){await nativeCaptionContent210(n);const field=n.page.locator('.ed-inspector').getByRole('textbox',{name:'原文',exact:true}).first();await expect(field).toBeEditable();return field;}
const translations=(facts:Json[])=>facts.map(c=>c.translation),sources=(facts:Json[])=>facts.map(c=>c.source),times=(facts:Json[])=>facts.map(c=>c.time);
/** Check visible caption wording and original source ranges when native save compacts inline text into the same real SRT file. */
export async function verifyNativeCaptionIsolation210(n:Navigation210,before:Json,captured?:Json[]){
 const original=before.content.tracks.filter((t:Json)=>t.type==='subtitle').flatMap((t:Json)=>t.clips);
 const expected=captured||original.flatMap((c:Json)=>(c.diff||[]).filter((d:Json)=>typeof d.text==='string').map((d:Json)=>{const lines=d.text.split(/\r?\n/);return {source:lines.filter((x:string)=>/[A-Za-z]/.test(x)).join(' '),translation:lines.filter((x:string)=>/[\u4e00-\u9fff]/.test(x)).join(' ')};}));
 const actual=await nativeCaptionFacts210(n);expect(expected.length,'原工程完整双语基线').toBe(actual.length);
 const normalize=(s:string)=>s.normalize('NFKC').replace(/[\p{P}\s]/gu,'').toLowerCase();
 expect(actual.map(c=>normalize(c.source))).toEqual(expected.map((c:Json)=>normalize(c.source)));expect(actual.map(c=>normalize(c.translation))).toEqual(expected.map((c:Json)=>normalize(c.translation)));
 if(captured)expect(actual.map(c=>c.time),'实际字幕起止显示保持').toEqual(captured.map(c=>c.time));
 const ranges=(p:Json)=>p.content.tracks.filter((t:Json)=>t.type==='subtitle').map((t:Json)=>({trackId:t.track_id,visible:t.visible,clips:t.clips.map((c:Json)=>({file:c.file_id,language:c.language,visible:c.visible,bindings:c.bindings}))}));
 expect(ranges(await n.get(before.project_id))).toEqual(ranges(before));n.checks.push({stage:'actual-bilingual-caption-isolation',sentences:actual.length,englishAndChineseUnchanged:true,sourceTimingAndVisibilityUnchanged:true});
 return actual;
}
const media=(p:Json)=>({video:p.content.tracks.filter((t:Json)=>t.type==='video'),audio:audioPlaybackFacts210(p)});
const voiceFields=(n:Navigation210)=>n.page.locator('.ed-voice-panel textarea[aria-label$="配音文案"],.ed-voice-panel textarea[aria-label$="配音文字"]');
async function voiceTexts(n:Navigation210){await n.choose('配音');await expect.poll(()=>voiceFields(n).count(),{timeout:60000}).toBeGreaterThan(1);return voiceFields(n).evaluateAll(es=>es.map(e=>(e as HTMLTextAreaElement).value));}
async function snapshot(n:Navigation210,s:Json){s.checks=structuredClone(n.checks);await n.record('checkpoint',s);}
async function preparedCopy(n:Navigation210,id:string,folder:string){
 const f=JSON.parse(await readFile(path.join(folder,id+'-location.json'),'utf8')),proof=JSON.parse(await readFile(path.join(folder,'same-workspace-copy-provenance-audit.json'),'utf8'));
 if(proof.id!==id||proof.f.pid!==f.pid||proof.targetStepsExecuted!==false)block210('本例现有前置副本身份不匹配，未新建或任意编辑');
 n.prepared[id]=f;n.caseWorkspaceId=proof.workspaceId;await n.enterConversation(f.cid);await n.open();if(await n.page.locator('.ed-project-name').innerText()!==f.name)await n.selectProject(f.name);
 n.checks.push({stage:'native-real-translation-copy-ready',sourceProject:proof.sourceProject,sameSourceWorkspace:true,newTestProject:f.pid,extraGenerationSubmitted:false});return{id,f,workspaceId:proof.workspaceId};
}
async function editTranslation(n:Navigation210,text:string){await nativeCaptionContent210(n);const field=n.page.locator('.ed-inspector').getByRole('textbox',{name:'译文',exact:true}).first();await expect(field).toBeEditable();await field.fill(text);await field.blur();await synced(n);await expect(field).toHaveValue(text);}
function onlyFirstChinese(before:Json[],after:Json[],text:string){expect(sources(after),'所有英语原文保持').toEqual(sources(before));expect(translations(after),'仅首句中文修改').toEqual([text,...translations(before).slice(1)]);expect(times(after),'字幕起止保持').toEqual(times(before));}
async function previewBoth(n:Navigation210,source:string,chinese:string){
 const seek=n.page.getByRole('slider',{name:'预览播放进度',exact:true}),box=await seek.boundingBox(),max=Number(await seek.getAttribute('max'));if(!box||max<=0)block210('本例真实预览进度控件不可用，未强制更改后台播放数据');
 await seek.click({position:{x:box.width/max,y:box.height/2}});
 const normalize=(text:string)=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 await expect.poll(async()=>{const text=normalize(await n.page.locator('[aria-label="工程实时预览"]').innerText());return text.includes(normalize(source))&&text.includes(normalize(chinese));},{timeout:30000,message:'实际预览应同时显示该句英语和中文'}).toBe(true);
}
export async function native054(n:Navigation210,folder:string){
 const s:Json=await preparedCopy(n,'054',folder),beforeFacts=await nativeCaptionFacts210(n);expect(beforeFacts.every((c:Json)=>/[A-Za-z]/.test(c.source)&&/[\u4e00-\u9fff]/.test(c.translation))).toBe(true);
 const p=await n.get(s.f.pid),track=p.content.tracks.find((t:Json)=>t.type==='subtitle');if(!track)block210('真实双语副本没有可辨认字幕轨道');
 const visibility=n.page.locator(`.ed-track-row[data-track-id="${track.track_id}"]`).getByRole('button',{name:/隐藏$|显示$/});await expect(visibility).toHaveCount(1);
 if((await visibility.getAttribute('aria-label'))?.endsWith('隐藏')){await visibility.click();await expect(visibility).toHaveAttribute('aria-label',/显示$/);}await visibility.click();await expect(visibility).toHaveAttribute('aria-label',/隐藏$/);await synced(n);
 await previewBoth(n,beforeFacts[0].source,beforeFacts[0].translation);s.before=await n.get(s.f.pid);s.captionBefore=beforeFacts;await snapshot(n,s);await n.shot('054-native-bilingual-explicitly-visible');
 for(const module of ['媒体','文稿','字幕','配音','水印'])await n.choose(module);expect(await nativeCaptionFacts210(n)).toEqual(beforeFacts);await previewBoth(n,beforeFacts[0].source,beforeFacts[0].translation);
 const text='双语独立编辑054';s.captionEditAttemptedAt=new Date().toISOString();await snapshot(n,s);await editTranslation(n,text);onlyFirstChinese(beforeFacts,await nativeCaptionFacts210(n),text);expect(media(await n.get(s.f.pid))).toEqual(media(s.before));await n.shot('054-native-Chinese-only-edited');
 await reopen210(n,s.f,'字幕');onlyFirstChinese(beforeFacts,await nativeCaptionFacts210(n),text);await previewBoth(n,beforeFacts[0].source,text);expect(media(await n.get(s.f.pid))).toEqual(media(s.before));
 n.checks.push({stage:'explicit-bilingual-kept',actualSourceAndTranslationFields:true,englishAndOtherChineseUnchanged:true,audioUnchanged:true,actualPreviewBothLanguages:true,physicalTwoFilesOrRowsRequired:false,firstTranslationDefaultCovered:false});await snapshot(n,s);await n.shot('054-native-bilingual-edit-reopened');
}
export async function native048(n:Navigation210,folder:string){
 const s:Json=await preparedCopy(n,'048',folder),before=await n.get(s.f.pid);s.before=before;s.captionBefore=await nativeCaptionFacts210(n);
 const voice=before.content.tracks.filter((t:Json)=>t.type==='audio'&&['narration','dubbing'].includes(t.role));expect(voice).toHaveLength(1);expect(voice[0].clips.length).toBeGreaterThanOrEqual(2);expect(!!voice[0].muted).toBe(false);
 await snapshot(n,s);await n.shot('048-native-existing-voices-baseline');const text='字幕与译制人声独立048。';s.captionEditAttemptedAt=new Date().toISOString();await snapshot(n,s);await editTranslation(n,text);
 onlyFirstChinese(s.captionBefore,await nativeCaptionFacts210(n),text);const edited=await n.get(s.f.pid);expect(media(edited)).toEqual(media(before));s.edited=edited;await snapshot(n,s);
 const row=n.page.locator(`.ed-track-row[data-track-id="${voice[0].track_id}"]`);await row.getByRole('button',{name:/静音$/}).click();await synced(n);await expect.poll(async()=>!!(await n.get(s.f.pid)).content.tracks.find((t:Json)=>t.track_id===voice[0].track_id).muted).toBe(true);
 const expected=structuredClone(edited);expected.content.tracks.find((t:Json)=>t.track_id===voice[0].track_id).muted=true;s.muted=await n.get(s.f.pid);expect(media(s.muted)).toEqual(media(expected));await snapshot(n,s);await n.shot('048-native-narration-only-muted');
 for(const module of ['媒体','水印','字幕'])await n.choose(module);await reopen210(n,s.f,'字幕');onlyFirstChinese(s.captionBefore,await nativeCaptionFacts210(n),text);expect(media(await n.get(s.f.pid))).toEqual(media(s.muted));await n.shot('048-native-muted-reopened');
 await row.getByRole('button',{name:/启用$/}).click();await synced(n);await expect.poll(async()=>!!(await n.get(s.f.pid)).content.tracks.find((t:Json)=>t.track_id===voice[0].track_id).muted).toBe(false);
 await reopen210(n,s.f,'字幕');onlyFirstChinese(s.captionBefore,await nativeCaptionFacts210(n),text);expect(media(await n.get(s.f.pid))).toEqual(media(edited));
 n.checks.push({stage:'existing-narration-unmuted-persisted',sourceAndBackgroundUnchanged:true,existingVoiceFilesAndPlaybackUnchanged:true,firstChineseOnly:true,EnglishAndOtherChineseUnchanged:true,noVoiceRegeneration:true,oldGenerationScopeDeferred:true});await snapshot(n,s);await n.shot('048-native-restored-voices-caption-kept');
}
export async function native036(n:Navigation210,s:Json){
 const originalVoice=await voiceTexts(n),beforeFacts=await nativeCaptionFacts210(n),before=await n.get(s.f.pid);s.nativeBefore={originalVoice,beforeFacts,before};await snapshot(n,s);
 const input=await nativeSourceCaption210(n);await input.fill('字幕测试');await input.blur();await synced(n);await n.shot('036-native-source-caption-edited');
 await n.page.locator('.ed-inspector').getByRole('button',{name:'样式',exact:true}).click();const size=n.page.locator('.ed-inspector').getByRole('spinbutton',{name:'字号',exact:true});await size.fill('80');await size.blur();await synced(n);
 expect(await voiceTexts(n)).toEqual(originalVoice);expect(audioPlaybackFacts210(await n.get(s.f.pid))).toEqual(audioPlaybackFacts210(before));
 const afterFacts=await nativeCaptionFacts210(n);expect(translations(afterFacts)).toEqual(translations(beforeFacts));expect(sources(afterFacts)).toEqual(['字幕测试',...sources(beforeFacts).slice(1)]);expect(times(afterFacts)).toEqual(times(beforeFacts));
 await reopen210(n,s.f,'字幕');await expect(await nativeSourceCaption210(n)).toHaveValue('字幕测试');await n.page.locator('.ed-inspector').getByRole('button',{name:'样式',exact:true}).click();await expect(n.page.locator('.ed-inspector').getByRole('spinbutton',{name:'字号',exact:true})).toHaveValue('80');
 n.checks.push({stage:'saved-reopened',sourceFirstOnly:true,allChineseTranslationsAndTimingUnchanged:true,allVoiceDraftsAndActualSoundsUnchanged:true,fontSize:80});await snapshot(n,s);await n.shot('036-native-style-reopened');
}
export async function native038(n:Navigation210,s:Json){
 const originalVoice=await voiceTexts(n),beforeFacts=await nativeCaptionFacts210(n),before=await n.get(s.f.pid);s.nativeBefore={originalVoice,beforeFacts,before};await snapshot(n,s);
 const input=await nativeSourceCaption210(n);await input.fill('字幕独立稿038');await input.blur();await synced(n);await n.shot('038-native-caption-saved');
 expect(await voiceTexts(n)).toEqual(originalVoice);const first=voiceFields(n).first();await first.fill('配音独立稿038');await first.blur();await synced(n);expect(await voiceFields(n).evaluateAll(es=>es.map(e=>(e as HTMLTextAreaElement).value))).toEqual(['配音独立稿038',...originalVoice.slice(1)]);
 const afterFacts=await nativeCaptionFacts210(n);expect(sources(afterFacts)).toEqual(['字幕独立稿038',...sources(beforeFacts).slice(1)]);expect(translations(afterFacts),'改配音稿不能默认覆盖中文字幕').toEqual(translations(beforeFacts));expect(times(afterFacts)).toEqual(times(beforeFacts));expect(audioPlaybackFacts210(await n.get(s.f.pid))).toEqual(audioPlaybackFacts210(before));
 await reopen210(n,s.f,'配音');expect(await voiceTexts(n)).toEqual(['配音独立稿038',...originalVoice.slice(1)]);expect(sources(await nativeCaptionFacts210(n))).toEqual(['字幕独立稿038',...sources(beforeFacts).slice(1)]);
 n.checks.push({stage:'independent-scripts-saved',sourceCaptionAndVoiceEditedSeparately:true,allChineseCaptionTextUnchanged:true,otherVoiceDraftsUnchanged:true,actualAudioUnchanged:true});await snapshot(n,s);await n.shot('038-native-independent-scripts-reopened');
}
