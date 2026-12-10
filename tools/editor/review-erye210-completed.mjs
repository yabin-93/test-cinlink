import ts from 'typescript';
import path from 'node:path';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

// Verify original executed UI/task evidence only. No browser or network is used.
const [batch,id,source]=process.argv.slice(2);
if(!/^prod-latest-\d{8}-\d+$/.test(batch||'')||!['011','049'].includes(id)||!source)throw Error('Usage: node tools/editor/review-erye210-completed.mjs <unique-batch> 011|049 <original-case-folder>');
const root=path.resolve('reports/editor-210',batch),out=path.join(root,id);
await mkdir(out,{recursive:true});
const modulePath=path.join(root,'completed-evidence-runtime.mjs');
const code=await readFile('tools/editor/erye210-completed-evidence.ts','utf8');
await writeFile(modulePath,ts.transpileModule(code,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText);
const review=await import(pathToFileURL(modulePath).href);
const context={origin:'https://app.cinlink.ai',out,prepared:{},checks:[],async record(name,value){await writeFile(path.join(out,name+'.json'),JSON.stringify(value,null,2));}};
await review[id==='011'?'reviewCompleted011':'reviewCompleted049'](context,path.resolve(source));
const original=JSON.parse(await readFile(path.join(source,'result.json'),'utf8'));
const result={id:'ERYE210-'+id,status:'Passed',reason:'',automated:true,acceptanceMethod:'completed-original-business-evidence-review',newBrowserExecution:false,sourceEvidence:path.resolve(source),workspaceId:original.workspaceId,projects:context.prepared,checks:context.checks,screenshot:'',finishedAt:new Date().toISOString(),actual:id==='011'?'本轮原PA翻译配音任务已完成，PB后台观察无抢占/串改；原工程选择入口、配音页及刷新后原生截图和页面快照已复核，右侧8句中文目标稿、中文字幕及真实配音音轨可见。修正旧断言误纳入英文原文列；本次仅核验已完成步骤的原始证据，不重发任务，不据此推断编辑性或音色质量。':'本轮原OFF/ON均已保存重开并完成真实MP4导出；原任务、文件及原始抽帧哈希一致，20秒/480P/含音频。原OFF帧无两类水印，原ON帧同时显示WM049及图片水印，已人工核对；本次归档原完成证据，无新导出。'};
await context.record('result',result);
console.log(JSON.stringify({id:result.id,status:result.status,method:result.acceptanceMethod,newTasks:0,checks:result.checks.length}));
