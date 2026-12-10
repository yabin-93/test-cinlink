import type {Page} from '@playwright/test';
/** Observe the deployed client's real protocol Response, without replacing its result. */
export async function submitNativeClientPrompt(page:Page,modulePath:string){
 await page.evaluate(async modulePath=>{
  const client=(await import(modulePath)).c,w=window as any;
  if(w.__cinlinkQaSubmission)throw Error('An original client submission observer already exists; inspect rather than repeat');
  const original=client._fetch,state:any={client,original,requests:[],error:''};
  state.wrapper=async function(this:any,input:any,options:any,...rest:any[]){
   const url=typeof input==='string'?input:input.url,method=(options?.method||'GET').toUpperCase();
   const observed=method==='POST'&&/(?:\/v[12]\/agent\/runs$|\/conversations\/[^/]+\/turns$)/.test(new URL(url,location.origin).pathname);
   const request:any=observed?{url,method,response:null}:null;if(request)state.requests.push(request);
   try{const response=await original.call(this,input,options,...rest);if(request)request.response={status:response.status,body:await response.clone().json().catch(()=>null)};return response;}
   catch(error){if(request)state.error=String(error);throw error;}
  };w.__cinlinkQaSubmission=state;client._fetch=state.wrapper;
 },modulePath);
 try{
  const send=page.locator('#workspace-send').first();await send.waitFor({state:'visible',timeout:20000});
  if(!await send.isEnabled())throw Error('当前发送按钮不可用；未提交');await send.click();
  await page.waitForFunction(()=>{const s=(window as any).__cinlinkQaSubmission;return s.error||s.requests.some((r:any)=>r.response)},undefined,{timeout:120000});
  const observed=await page.evaluate(()=>{const s=(window as any).__cinlinkQaSubmission;return {error:s.error,requests:s.requests}});
  if(observed.error)throw Error('原客户端提交受理未知：'+observed.error);
  const actual=observed.requests.find((r:any)=>r.response);if(!actual)throw Error('原客户端未返回提交回执；禁止重发');
  return {status:actual.response.status,body:actual.response.body,requests:observed.requests.length,url:actual.url,transport:'deployed-native-client'};
 }finally{await page.evaluate(()=>{const w=window as any,s=w.__cinlinkQaSubmission;if(s?.client._fetch===s.wrapper)s.client._fetch=s.original;delete w.__cinlinkQaSubmission;});}
}
