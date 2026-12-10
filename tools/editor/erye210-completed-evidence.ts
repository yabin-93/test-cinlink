import {createHash} from 'node:crypto';
import {readFile,copyFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {expect} from '@playwright/test';
import type {Navigation210} from './erye210.js';
type Json=Record<string,any>;
type ReviewContext=Pick<Navigation210,'origin'|'out'|'prepared'|'checks'|'record'>;
const read=async(p:string)=>JSON.parse(await readFile(p,'utf8'));
const sha=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');

/** Complete review of actual, already executed steps; never starts UI tasks. */
export async function reviewCompleted011(n:ReviewContext,source:string){
 const s:Json=await read(path.join(source,'011-agent-checkpoint.json'));
 const r:Json=await read(path.join(source,'011-original-business-review.json'));
 expect(s.origin).toBe(n.origin);expect(s.submitted.submitRequests).toBe(1);
 expect(s.completed.status).toMatch(/done|completed|succeeded/);expect(s.violations).toEqual([]);
 expect(s.samples.length).toBeGreaterThan(0);
 expect(s.samples.every((x:Json)=>x.view.name===s.pb.name&&x.view.module.includes('媒体'))).toBe(true);
 expect(r.originalRunId).toBe(s.submitted.runId);expect(r.targetProjectId).toBe(s.pa.pid);
 const screenshot=await readFile(path.join(source,'ERYE210-011-failed.png'));
 expect(sha(screenshot)).toBe(r.originalScreenshotSha256);
 const snapshot=await readFile(path.resolve(r.originalSnapshotPath));expect(sha(snapshot)).toBe(r.originalSnapshotSha256);
 const text=snapshot.toString('utf8');expect(text).toContain(s.pa.name);
 const actual=[...text.matchAll(/textbox "第\s*(\d+)\s*句配音(?:文案|文字)"[^\n]*?:\s*([^\n]+)/g)].map(m=>({sentence:Number(m[1]),text:m[2].trim()}));
 expect(actual).toEqual(r.targetDrafts);expect(actual).toHaveLength(8);
 expect(actual.every(x=>/[\u4e00-\u9fff]/.test(x.text))).toBe(true);
 expect(r.originalPageShowsTargetProject).toBe(true);expect(r.narrationTrackVisible).toBe(true);
 n.prepared['011-PA']=s.pa;n.prepared['011-PB']=s.pb;
 await n.record('011-original-business-review',{...r,originalSnapshotPath:undefined,sourceBatch:path.basename(path.dirname(source)),originalRunnerAssertion:'included read-only English source fields',noNewTask:true,scope:'Published entry, saved target result visibility, and observed PB isolation only; not editability or voice quality'});
 await copyFile(path.join(source,'ERYE210-011-failed.png'),path.join(n.out,'011-original-post-reload-reviewed.png'));
 n.checks.push({stage:'agent-completed-background',runIds:s.runIds,completed:s.completed,violations:s.violations,samples:s.samples.length});
 n.checks.push({stage:'target-language-content',targetDrafts:actual,narrationTrackVisible:true,originalPostReloadScreenshotSha256:sha(screenshot)});
 n.checks.push({stage:'v3-explicit-editor-navigation',passed:true,entry:'original project picker then Voiceover and reload',sameOriginalAcceptedRun:true,completedEvidenceReview:true});
 await n.record('checkpoint',{id:'011',workspaceId:s.workspaceId,f:s.pa,checks:n.checks,sourceBatch:path.basename(path.dirname(source)),completedEvidenceReview:true});
}

export async function reviewCompleted049(n:ReviewContext,source:string){
 const s:Json=await read(path.join(source,'checkpoint.json')),r:Json=await read(path.join(source,'049-visual-review.json'));
 expect(s.id).toBe('049');expect(s.distinctWatermarksPrepared).toBe(true);n.prepared['049']=s.f;
 n.checks.push(...s.checks);
 await n.record('049-original-export-evidence-source',{sourceBatch:path.basename(path.dirname(source)),sameProject:s.f,completedOriginalExports:true,newExports:0});
 for(const phase of ['OFF','ON']){
  const result=s[`export${phase}`].result;expect(result.taskId).toBeTruthy();
  const mp4=await readFile(path.join(source,`049-${phase}.mp4`)),frame=await readFile(path.join(source,result.frame));
  expect(sha(mp4)).toBe(result.mp4Sha256);expect(sha(frame)).toBe(result.frameSha256);
  expect(r[phase].mp4Sha256).toBe(sha(mp4));expect(r[phase].frameSha256).toBe(sha(frame));
  expect(r[phase].textPresent).toBe(phase==='ON');expect(r[phase].imagePresent).toBe(phase==='ON');
  expect(result.metadata.streams.some((x:Json)=>x.codec_type==='video'&&x.height===480)).toBe(true);
  expect(result.metadata.streams.some((x:Json)=>x.codec_type==='audio')).toBe(true);
  expect(Number(result.metadata.format.duration)).toBeCloseTo(20,1);
  await copyFile(path.join(source,`049-${phase}.mp4`),path.join(n.out,`049-${phase}.mp4`));
 }
 for(const file of await readdir(source))if(file.endsWith('.png')&&/^049-(?:OFF|ON|source)/.test(file))await copyFile(path.join(source,file),path.join(n.out,file));
 await n.record('049-visual-review',r);n.checks.push({stage:'native-off-on-video-visual-review',...r,originalExportTasksReused:true,completedEvidenceReview:true});
 await n.record('checkpoint',{...s,checks:n.checks,completedEvidenceReview:true});
}
