import {test}from'node:test';import assert from'node:assert/strict';import fs from'node:fs/promises';import os from'node:os';import path from'node:path';
import{timelineContext,timelinePlan,unchangedTracks,businessTracks,highlightReviewTimes}from'./timeline-operations.mjs';
async function fixture(cases,config={},extra={}){const outDir=await fs.mkdtemp(path.join(os.tmpdir(),'cinlink-timeline-safety-'));await fs.writeFile(path.join(outDir,'media.json'),'{}');await fs.writeFile(path.join(outDir,'execution.json'),JSON.stringify({workspaceId:'qa',cases,...extra}));const calls=[];const page=new Proxy({},{get:(_,name)=>async()=>{calls.push(name);throw Error('Unexpected browser action');}});return{ctx:await timelineContext(page,{outDir,...config}),calls};}
test('baseline variants are explicit and trimming has two isolated sides',()=>{assert.equal(timelinePlan.length,35);for(const id of ['083','084','085'])assert.equal(timelinePlan.filter(x=>x.caseId===id).length,id==='085'?16:8);assert.equal(new Set(timelinePlan.map(x=>x.key)).size,35);});
test('another running original task prevents opening a fresh variant',async()=>{const{ctx,calls}=await fixture({'081-T1':{submittedAt:'yes',runStatus:'running'}});await assert.rejects(()=>ctx.open('083-S0-split'),/未结束/);assert.equal(calls.length,0);});
test('accepted no-source generation is never submitted twice',async()=>{const{ctx,calls}=await fixture({'083-G-split':{submittedAt:'yes',definition:{media:null}}});await assert.rejects(()=>ctx.submit('083-G-split'),/不能重发/);assert.equal(calls.length,0);});
test('082 translation must follow in the same conversation',async()=>{const{ctx,calls}=await fixture({});await assert.rejects(()=>ctx.open('082-T1'),/同会话/);assert.equal(calls.length,0);});
test('independent non-target sound must preserve its complete clip content',()=>{const before={content:{tracks:[{track_id:'video',clips:[{source_in_sec:0}]},{track_id:'independent',clips:[{source_in_sec:0,timeline_start_sec:6}]}]}};const after=structuredClone(before);after.content.tracks[0].clips[0].source_in_sec=1;assert.equal(unchangedTracks(before,after,['video']),true);after.content.tracks[1].clips[0].timeline_start_sec=7;assert.equal(unchangedTracks(before,after,['video']),false);});
test('splitting the separate original sound keeps the muted video audit stable', () => {
 const before = { content: { tracks: [
  { track_id: 'video', type: 'video', muted: true, clips: [{ file_id: 'original', source_out_sec: 20 }] },
  { track_id: 'audio', type: 'audio', role: 'source', clips: [{ file_id: 'original', source_in_sec: 0, source_out_sec: 20 }] },
 ] } };
 const after = structuredClone(before);
 after.content.tracks[0].clips[0].source_audio = false;
 after.content.tracks[1].clips = [{ file_id: 'original', source_in_sec: 0, source_out_sec: 10 }, { file_id: 'original', source_in_sec: 10, source_out_sec: 20 }];
 assert.equal(unchangedTracks(before, after, ['audio']), true);
 assert.equal(unchangedTracks(before, after), false);
 before.content.tracks[0].muted = false;
 after.content.tracks[0].muted = false;
 assert.equal(unchangedTracks(before, after, ['audio']), false);
});
test('auxiliary cue-to-voice indexing is ignored while an audio source swap is detected',()=>{const a={content:{tracks:[{track_id:'voice',clips:[{file_id:'actual-sound',timeline_start_sec:1,speech_source:{block_ids:['cue']}}]}]}},b=structuredClone(a);b.content.tracks[0].clips[0].speech_source={block_ids:['voice']};assert.deepEqual(businessTracks(a),businessTracks(b));b.content.tracks[0].clips[0].file_id='different-sound';assert.notDeepEqual(businessTracks(a),businessTracks(b));});
test('clearing the original audio link keeps playback while losing the BGM link is still detected', () => {
 const before = { content: { tracks: [
  { track_id: 'source', type: 'audio', role: 'source', linked_video_track_id: 'video', clips: [
   { file_id: 'original-audio', timeline_start_sec: 0, source_in_sec: 0, source_out_sec: 20 }
  ] },
  { track_id: 'bgm', type: 'audio', role: 'background', linked_video_track_id: 'video', clips: [] }
 ] } };
 const after = structuredClone(before);
 delete after.content.tracks[0].linked_video_track_id;
 assert.equal(unchangedTracks(before, after), true);

 after.content.tracks[0].clips[0].timeline_start_sec = 1;
 assert.equal(unchangedTracks(before, after), false);

 after.content.tracks[0].clips[0].timeline_start_sec = 0;
 delete after.content.tracks[1].linked_video_track_id;
 assert.equal(unchangedTracks(before, after), false);
});
test('highlight review handles whole-second boundaries and skips summary timestamps', () => {
 const text = '略过 00:03.000。\n(00:04.320–00:11.240)片段一\n(00:42.480–00:48)片段二';
 assert.deepEqual(highlightReviewTimes(text), [4.32, 11.24, 42.48, 48]);
});
test('credit recovery requires fresh user confirmation for exactly the failed run',async()=>{const{ctx,calls}=await fixture({'085-T2-trim-tail':{runStatus:'failed',runError:{code:'insufficient_credits'},runId:'current-run'}},{recoveryReason:'credits-restored'},{creditRecovery:{case:'085-T2-trim-tail',failedRunId:'older-run',confirmedAt:'earlier'}});await assert.rejects(()=>ctx.restartCredits('085-T2-trim-tail'),/必须有用户/);assert.equal(calls.length,0);});
test('a terminal product failure cannot be relabeled as a credit retry',async()=>{const{ctx,calls}=await fixture({'085-T2-trim-tail':{runStatus:'failed',runError:{code:'product_error'}}},{recoveryReason:'credits-restored'});await assert.rejects(()=>ctx.restartCredits('085-T2-trim-tail'),/只允许/);assert.equal(calls.length,0);});
