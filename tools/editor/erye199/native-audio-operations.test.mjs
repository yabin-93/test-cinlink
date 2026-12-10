import{test}from'node:test';import assert from'node:assert/strict';import fs from'node:fs/promises';import os from'node:os';import path from'node:path';
import{nativeAudioContext,nativeAudioPlan}from'./native-audio-operations.mjs';
test('original audio splitting only uses dubbing workflows with a separate source track', () => {
 const variants = nativeAudioPlan.filter(variant => variant.caseId === '095');
 assert.deepEqual(variants.map(variant => variant.combination), ['T1', 'T2', 'X1', 'X2']);
 assert.ok(variants.every(variant => variant.role === 'source'));
});
async function fixture(cases){const outDir=await fs.mkdtemp(path.join(os.tmpdir(),'cinlink-native-audio-safety-'));await fs.writeFile(path.join(outDir,'media.json'),'{}');await fs.writeFile(path.join(outDir,'execution.json'),JSON.stringify({workspaceId:'qa',cases}));const calls=[];const page=new Proxy({},{get:(_,name)=>async()=>{calls.push(name);throw Error('Unexpected browser action');}});return{ctx:await nativeAudioContext(page,{outDir}),calls};}
test('accepted original-audio preparation cannot be submitted again',async()=>{const{ctx,calls}=await fixture({'095-X2-split':{submittedAt:'accepted',runStatus:'running'}});await assert.rejects(()=>ctx.start('095-X2-split'),/已有原任务/);assert.equal(calls.length,0);});
test('uncertain BGM trim intent stops before any repeated edit',async()=>{const{ctx,calls}=await fixture({'093-T1-trim-head':{stage:'Ready',runStatus:'done',editIntent:'dispatched'}});await assert.rejects(()=>ctx.drive('093-T1-trim-head'),/已有目标操作意图/);assert.equal(calls.length,0);});
test('another active task prevents opening the reverse-linkage preparation',async()=>{const{ctx,calls}=await fixture({'090-T2-cross-audio':{submittedAt:'accepted',runStatus:'running'}});await assert.rejects(()=>ctx.open('091-X1-split'),/未结束/);assert.equal(calls.length,0);});
test('completed BGM cross-track result is observed without mutation',async()=>{const{ctx,calls}=await fixture({'094-T2-cross-bgm':{stage:'Executed',status:'Failed'}});assert.deepEqual(await ctx.drive('094-T2-cross-bgm'),{key:'094-T2-cross-bgm',status:'Failed'});assert.equal(calls.length,0);});
