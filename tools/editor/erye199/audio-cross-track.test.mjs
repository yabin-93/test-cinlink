import{test}from'node:test';import assert from'node:assert/strict';import fs from'node:fs/promises';import os from'node:os';import path from'node:path';
import{audioCrossPlan,audioCrossContext,sameTrackContents,sameClipAfterCross}from'./audio-cross-track.mjs';import{timelinePlan}from'./timeline-operations.mjs';
async function fixture(cases){const outDir=await fs.mkdtemp(path.join(os.tmpdir(),'cinlink-cross-safety-'));await fs.writeFile(path.join(outDir,'media.json'),'{}');await fs.writeFile(path.join(outDir,'execution.json'),JSON.stringify({workspaceId:'qa',cases}));const calls=[];const page=new Proxy({},{get:(_,name)=>async()=>{calls.push(name);throw Error('Unexpected browser action');}});return{ctx:await audioCrossContext(page,{outDir}),calls};}
test('086 covers eight native profiles and audio cases cover both six-track modes independently',()=>{assert.equal(audioCrossPlan.length,18);assert.equal(new Set(audioCrossPlan.map(x=>x.key)).size,18);assert.equal(audioCrossPlan.filter(x=>x.caseId==='086').length,8);assert.equal(audioCrossPlan.filter(x=>x.caseId==='089').length,4);assert.equal(timelinePlan.length,35);assert.ok(!timelinePlan.some(x=>x.caseId==='086'));});
test('accepted new-case request cannot start again',async()=>{const{ctx,calls}=await fixture({'086-S0-cross-video':{submittedAt:'yes',runStatus:'running'}});await assert.rejects(()=>ctx.start('086-S0-cross-video'),/已有原任务/);assert.equal(calls.length,0);});
test('cross-track edit intent prevents replay before any browser operation',async()=>{const{ctx,calls}=await fixture({'090-T1-cross-audio':{stage:'Ready',editIntent:'dispatched'}});await assert.rejects(()=>ctx.begin('090-T1-cross-audio'),/已有操作意图/);assert.equal(calls.length,0);});
test('preparing independent audio requires the original native task to have completed',async()=>{const{ctx,calls}=await fixture({'087-T1-split':{runStatus:'running'}});await assert.rejects(()=>ctx.prepare('087-T1-split'));assert.equal(calls.length,0);});
test('cross-track observation ignores rebuilt identities but detects a real original-audio displacement',()=>{const a={content:{tracks:[{track_id:'old',type:'audio',role:'source',linked_video_track_id:'old-video',clips:[{clip_id:'old-clip',file_id:'original',timeline_start_sec:0,source_in_sec:0,source_out_sec:20}]}]}},b=structuredClone(a);b.content.tracks[0].track_id='rebuilt';b.content.tracks[0].linked_video_track_id='new-video';b.content.tracks[0].clips[0].clip_id='new-clip';assert.equal(sameTrackContents(a,b),true);b.content.tracks[0].clips[0].timeline_start_sec=1;assert.equal(sameTrackContents(a,b),false);});
test('crossed video can make embedded audio explicit when its separate original audio is preserved', () => {
 const clip = { file_id: 'original', timeline_start_sec: 0, source_in_sec: 0, source_out_sec: 20 };
 const moved = { ...clip, source_audio: false };
 const before = { content: { tracks: [{ track_id: 'source', type: 'audio', role: 'source', muted: false, clips: [clip] }] } };
 const after = structuredClone(before);
 assert.equal(sameClipAfterCross(before, after, clip, moved, 'video'), true);
 assert.equal(sameClipAfterCross(before, after, clip, { ...moved, timeline_start_sec: 1 }, 'video'), false);
 assert.equal(sameClipAfterCross(before, after, clip, { ...moved, file_id: 'wrong-file' }, 'video'), false);
 after.content.tracks[0].muted = true;
 assert.equal(sameClipAfterCross(before, after, clip, moved, 'video'), false);
 after.content.tracks = [];
 assert.equal(sameClipAfterCross(before, after, clip, moved, 'video'), false);
});
