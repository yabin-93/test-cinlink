import type {Page} from '@playwright/test';
type Match={bodyIncludes?:string;projectId?:string;pathIncludes?:string};
/** Native editor operations can execute locally without the API transport; observe their actual published task records read-only. */
export async function nativeEditorTasks210(page:Page,modulePath:string,pid:string,taskType:string){
 if(process.env.CINLINK_ERYE210_EXECUTION_MODULE)return page.evaluate(async({modulePath,pid,taskType})=>{const execution=(await import(modulePath)).e;return execution.list(pid).map((r:any)=>r.task).filter((t:any)=>t?.task_type===taskType);},{modulePath:process.env.CINLINK_ERYE210_EXECUTION_MODULE,pid,taskType});
 return page.evaluate(async({modulePath,pid,taskType})=>{const db=(await import(modulePath)).h;return(await db.tool_calls.where('runId').equals('editor:'+pid).toArray()).filter((r:any)=>r.name===taskType).map((r:any)=>r.result?.task).filter(Boolean);},{modulePath,pid,taskType});
}
export async function setExecutionSubmitAbort210(page:Page,modulePath:string,pid:string){
 await page.evaluate(async({modulePath,pid})=>{const execution=(await import(modulePath)).e,w=window as any;if(w.__cinlinkQaExecutionAbort)throw Error('原故障控制尚未恢复');const state:any={execution,original:execution.submit,pid,aborted:0};state.wrapper=function(this:any,projectId:string,taskType:string,...args:any[]){if(!state.aborted&&projectId===pid&&taskType==='dubbing.generate'){state.aborted++;return Promise.reject(new DOMException('Network request interrupted before submission','NetworkError'));}return state.original.call(this,projectId,taskType,...args);};execution.submit=state.wrapper;w.__cinlinkQaExecutionAbort=state;},{modulePath,pid});
}
export async function executionSubmitAbortCount210(page:Page){return page.evaluate(()=>(window as any).__cinlinkQaExecutionAbort?.aborted||0);}
export async function clearExecutionSubmitAbort210(page:Page){await page.evaluate(()=>{const w=window as any,s=w.__cinlinkQaExecutionAbort;if(s?.execution.submit===s.wrapper)s.execution.submit=s.original;delete w.__cinlinkQaExecutionAbort;});}
/** Passthrough observation of the exact client used by the deployed page. */
export async function nativeProtocolMark210(page:Page,modulePath:string){
 return page.evaluate(async modulePath=>{
  const w=window as any,client=(await import(modulePath)).c;
  if(!w.__cinlinkQaProtocol){
   const state:any={seq:0,journal:[],client,original:client._fetch,abort:null};
   state.wrapper=async function(this:any,input:any,options:any,...rest:any[]){
    const url=typeof input==='string'?input:input.url,method=(options?.method||'GET').toUpperCase(),body=typeof options?.body==='string'?options.body:'';
    const item:any={seq:++state.seq,path:new URL(url,location.origin).pathname,method,body,startedAt:Date.now(),response:null};state.journal.push(item);if(state.journal.length>200)state.journal.shift();
    const abort=state.abort;
    if(abort?.remaining>0&&method==='POST'&&body.includes(abort.bodyIncludes)&&body.includes(abort.projectId)){
     abort.remaining--;abort.aborted++;item.clientAborted=true;throw new DOMException('QA client submission interrupted before execution','NetworkError');
    }
    try{const response=await state.original.call(this,input,options,...rest);item.response={status:response.status,body:(response.headers.get('content-type')||'').includes('json')?await response.clone().json().catch(()=>null):null};return response;}
    catch(error){item.error=String(error);throw error;}
   };client._fetch=state.wrapper;w.__cinlinkQaProtocol=state;
  }return w.__cinlinkQaProtocol.seq as number;
 },modulePath);
}
export async function nativeProtocolReceipts210(page:Page,after:number,match:Match){
 return page.evaluate(({after,match})=>((window as any).__cinlinkQaProtocol?.journal||[]).filter((r:any)=>r.seq>after&&r.method==='POST'&&(!match.bodyIncludes||r.body.includes(match.bodyIncludes))&&(!match.projectId||r.body.includes(match.projectId))&&(!match.pathIncludes||r.path.includes(match.pathIncludes))).map((r:any)=>({seq:r.seq,path:r.path,response:r.response,error:r.error,clientAborted:r.clientAborted})),{after,match});
}
export async function waitNativeReceipt210(page:Page,after:number,match:Match,timeout=45000){
 const until=Date.now()+timeout;
 while(Date.now()<until){const actual=(await nativeProtocolReceipts210(page,after,match)).find((r:any)=>r.response);if(actual)return {json:async()=>actual.response.body,status:()=>actual.response.status,ok:()=>actual.response.status>=200&&actual.response.status<300,protocolTransport:'deployed-native-client'};await page.waitForTimeout(150);}
 throw new Error('当前客户端原请求未在观察窗口内返回回执；保留原任务，不自动重发');
}
export async function setNativeClientAbort210(page:Page,bodyIncludes:string,projectId:string){
 await page.evaluate(({bodyIncludes,projectId})=>{(window as any).__cinlinkQaProtocol.abort={bodyIncludes,projectId,remaining:1,aborted:0};},{bodyIncludes,projectId});
}
export async function nativeClientAbortCount210(page:Page){return page.evaluate(()=>(window as any).__cinlinkQaProtocol?.abort?.aborted||0);}
export async function clearNativeClientAbort210(page:Page){await page.evaluate(()=>{if((window as any).__cinlinkQaProtocol)(window as any).__cinlinkQaProtocol.abort=null;});}
export async function readActualBrowserFile210(page:Page,url:string){
 const encoded=await page.evaluate(async url=>{const response=await fetch(url,{credentials:'include',signal:AbortSignal.timeout(120000)});if(!response.ok)throw Error('Actual file read HTTP '+response.status);const bytes=new Uint8Array(await response.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(binary);},url);
 return Buffer.from(encoded,'base64');
}
