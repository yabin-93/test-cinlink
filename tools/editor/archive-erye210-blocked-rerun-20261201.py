"""Archive only this rerun's four cases; preserve the other 52 cases and all prior evidence."""
from pathlib import Path
import argparse,hashlib,json,re,shutil,yaml
ROOT=Path(__file__).resolve().parents[2];DOC=ROOT/'docs/cases/requirements/ERYE-210';RUNS=ROOT/'reports/editor-210'
IDS={'ERYE210-011','ERYE210-017','ERYE210-052','ERYE210-056'}
REPORT='results-blocked-rerun-production-20261201.md';STATE='execution-status-blocked-rerun-20261201.json';EVIDENCE=DOC/'evidence-blocked-rerun-production-20261201'
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def write(p,v):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def clean(v):
 if isinstance(v,dict):return{k:clean(x)for k,x in v.items()if not re.search(r'authorization|password|cookie|media_context|signed.?url|download.?url',k,re.I)}
 if isinstance(v,list):return[clean(x)for x in v]
 if isinstance(v,str):return re.sub(r'https?://[^\s"<>]*[?][^\s"<>]*','[private URL omitted]',v)
 return v
def main():
 parser=argparse.ArgumentParser();parser.add_argument('--partial',action='store_true');args=parser.parse_args()
 baseline=DOC/'execution-history-before-blocked-rerun-20261201.json'
 if not baseline.exists():write(baseline,read(DOC/'execution-status-current.json'))
 before=read(baseline);assert before['counts']=={'Passed':52,'Failed':0,'Blocked':4,'Not Applicable':0,'Not Run':0}
 old={c['id']:c for c in before['cases']};records={};sources={}
 for batch in sorted(RUNS.glob('prod-blocked-rerun-20261201-*')):
  errors={}
  def collect(node):
   for spec in node.get('specs',[]):
    match=re.search(r'ERYE210-\d{3}',spec.get('title',''))
    if match:
     messages=[e.get('message','')for t in spec.get('tests',[])for r in t.get('results',[])for e in r.get('errors',[])]
     if messages:errors[match[0]]=re.sub(r'\x1b\[[0-9;]*m','',messages[0])[:2600]
   for suite in node.get('suites',[]):collect(suite)
  if(batch/'playwright.json').exists():
   try:collect(read(batch/'playwright.json'))
   except json.JSONDecodeError:pass
  for file in batch.glob('[0-9][0-9][0-9]/result.json'):
   record=read(file);id=record['id'];assert id in IDS
   if not record.get('reason'):record['reason']=errors.get(id,'')
   if id not in records or record['finishedAt']>records[id]['finishedAt']:records[id]=record;sources[id]=file.parent
 if not args.partial:assert set(records)==IDS,('Four actual terminal records required',set(records))
 assert records,'No actual new result to archive'
 EVIDENCE.mkdir(parents=True,exist_ok=True);native={};updated={}
 for id,raw in records.items():
  folder=EVIDENCE/id[-3:];folder.mkdir(parents=True,exist_ok=True);source=sources[id];record=clean(raw)
  record.update(sourceBatch=source.parent.name,report=REPORT,evidence=f'{EVIDENCE.name}/{id[-3:]}/result.json',previousResult={'status':old[id]['status'],'report':old[id].get('report')})
  record['actual']=record.get('actual')or('本例本轮全部页面业务及实际结果验收通过。'if record['status']=='Passed'else record.get('reason')or'见原始页面与断言，需核对实际失败步骤。')
  if id=='ERYE210-011'and record['status']=='Passed':
   record['actual']='新建原片PA后台翻译配音，PB保持Media且无切换或内容串入；沿同一原任务完成后，经工程选择器打开PA，核验5句中文配音及字幕、声音，并验证刷新与重开。结果卡直接跳转旧测试点仍未覆盖。'
  if id=='ERYE210-017'and record['status']=='Passed':
   record['actual']='在真实提交前中断一次首句配音请求，未新增受理任务，页面显示错误且旧声保留；恢复后明确提交成功，仅首句替换，其余4句稿件及声音、原双语字幕和时间保持。远端执行失败分支未覆盖。'
  outcome=source/'056-original-export-completion-audit.json'
  if id=='ERYE210-056'and record['status']=='Blocked'and outcome.exists():
   audit=read(outcome);assert audit['status']=='done'and audit['newSubmission']is False
   record['actual']='本轮原生导出任务已成功交付视频，没有出现真实模块报错；因此“报错后切换Media/Captions/Watermark”的前置仍未形成，相关导航分支未执行，不记为通过。原导出未重发，也未注入错误。';record['originalExportOutcome']=clean(audit)
  for key in ['cloudDefect','cloudSync','historicalDefect','deferredCoverage']:
   if key in old[id]:record[key]=old[id][key]
  checkpoint=source/'checkpoint.json'
  if checkpoint.exists():
   data=read(checkpoint)
   if data.get('workspaceId'):record['workspaceId']=data['workspaceId']
  updated[id]=record
  # Current evidence contains only the latest observer's images; earlier scenes remain in history.
  for stale in folder.glob('*.png'):
   if not(source/stale.name).exists():
    history=EVIDENCE/'observer-history'/'previous-current'/id[-3:];history.mkdir(parents=True,exist_ok=True)
    shutil.move(str(stale),str(history/(stale.stem+'-'+hashlib.sha256(stale.read_bytes()).hexdigest()[:12]+'.png')))
  for picture in source.glob('*.png'):
   dest=folder/picture.name
   if dest.exists()and dest.read_bytes()!=picture.read_bytes():
    history=EVIDENCE/'observer-history'/(record['sourceBatch']+'-previous')/id[-3:];history.mkdir(parents=True,exist_ok=True);shutil.copyfile(dest,history/(dest.stem+'-'+hashlib.sha256(dest.read_bytes()).hexdigest()[:12]+'.png'))
   shutil.copyfile(picture,dest);native[str(dest.relative_to(EVIDENCE)).replace('\\','/')]=str(picture.relative_to(ROOT)).replace('\\','/')
  write(folder/'result.json',record)
  for audit in source.glob('*audit*.json'):write(folder/audit.name,clean(read(audit)))
 # Preserve all native failure/preparation screenshots without confusing them with final outcomes.
 for batch in sorted(RUNS.glob('prod-blocked-rerun-20261201-*')):
  for picture in batch.glob('[0-9][0-9][0-9]/*.png'):
   history=EVIDENCE/'observer-history'/batch.name/picture.parent.name;history.mkdir(parents=True,exist_ok=True)
   shutil.copyfile(picture,history/picture.name)
 cases=[updated.get(c['id'],c)for c in before['cases']]
 for c in cases:
  if c['id']not in IDS:assert c==old[c['id']]
 counts={s:sum(c['status']==s for c in cases)for s in ['Passed','Failed','Blocked','Not Applicable','Not Run']}
 batch_counts={s:sum(c['status']==s for c in updated.values())for s in counts};state={'date':'2026-12-01','origin':'https://app.cinlink.ai','browser':'headed Google Chrome / Windows','result':'In Progress'if args.partial else'Completed','scope':sorted(IDS),'executed':len(updated),'counts':batch_counts,'currentCounts':counts,'cases':list(updated.values()),'cloudWrites':0};write(DOC/STATE,state)
 current={**before,'updated':'2026-12-01','counts':counts,'cases':cases,'latestReport':REPORT,'latestBatch':'prod-blocked-rerun-20261201','latestBatchResult':state['result']};write(DOC/'execution-status-current.json',current)
 brief=' / '.join(f'{n} {s}'for s,n in batch_counts.items());total=' / '.join(f'{n} {s}'for s,n in counts.items());summary=f'2026-12-01生产有头Chrome复跑011、017、052、056，已记录{len(updated)}/4：{brief}。当前56条：{total}。'+('本轮执行中。'if args.partial else'本轮执行结束。')+'其余52条（含015按用户确认复核Passed）及云效关联保持；本次未写云效。'
 lines=['# ERYE-210 四条阻塞用例复跑（2026-12-01）','',summary,'','本轮新建独立项目和工程；通过当前已部署页面的实际工程与执行服务准备，目标操作在生产Chrome执行。真实补槽沿原任务填写，受理后不重复生成或导出。脚本适配与前置失败单独记录，不当作产品验收通过。','','## 上轮阻塞原因','','| 用例 | 上轮原因 |','|---|---|']
 for id in sorted(IDS):lines.append(f"| {id} | {old[id].get('actual',old[id].get('reason','')).replace('|','／').replace(chr(10),' ')} |")
 lines+=['','## 本轮结果','','| 用例 | 状态 | 实际结果 |','|---|---|---|']
 for id in sorted(IDS):
  r=updated.get(id);lines.append(f"| [{id}](#{id.lower()}) | {r['status']if r else'本轮待完成'} | {(r['actual']if r else'原任务或前置准备中，尚无本轮最终结论。').replace('|','／').replace(chr(10),' ')} |")
 for id,r in sorted(updated.items()):
  lines+=['',f'## {id}','',f"**{r['status']}**。{r['actual']}",'',f"批次：`{r['sourceBatch']}`；[逐项记录]({r['evidence']})。",'']
  for check in r.get('checks',[]):
   if isinstance(check,dict)and'stage'in check:lines.append('- '+str(check['stage']))
  for p in sorted((EVIDENCE/id[-3:]).glob('*.png')):
   if re.search('failed|blocked|passed|final|error|ready|recovered',p.name,re.I):lines+=['',f'![{id}原生现场]({EVIDENCE.name}/{id[-3:]}/{p.name})']
 lines+=['','## 历史与边界','','[复跑前状态](execution-history-before-blocked-rerun-20261201.json) · [11月30日执行及015复核](results-latest-production-20261130.md) · [当前进度](execution-status-current.md)。原截图与日志保留；阻塞的目标步骤不计通过。',''];(DOC/REPORT).write_text('\n'.join(lines),encoding='utf-8')
 details=['## 052 分步结论与阻塞现场','','源英语音轨原音量为0，分析前临时100%，真实清理2个停顿后恢复0；首句明确生成成功且其余4句保护、独立背景音量50%均已核验。唯一原导出成功为854×480、18.730667秒，实际抽帧保留BEFORE052和原双语字幕。导出期间字幕输入禁用，故未覆盖运行中编辑及快照隔离；导出完成后的C1和AFTER052修改、刷新保持仅为独立通过步骤。不能据此把整例改为Passed。','','![052导出运行中字幕禁用原图]('+EVIDENCE.name+'/observer-history/prod-blocked-rerun-20261201-09/052/ERYE210-052-failed.png)','','![052原导出视频实际抽帧]('+EVIDENCE.name+'/observer-history/prod-blocked-rerun-20261201-09/052/052-export-frozen-frame.png)','','[原导出及审核摘要]('+EVIDENCE.name+'/052/052-export-review-audit.json)','','准备及观察器调试的原图保留在 `'+EVIDENCE.name+'/observer-history/`；旧超时、加载和定位断言不作为当前产品失败。052分析失败仅在核对真实音量0后修正前置继续，同一清理和首句成功生成后均未重复；导出也仅提交一次。其余52条使用原状态，本轮没有重跑全部56条。','']
 if 'ERYE210-052'in updated:(DOC/REPORT).write_text((DOC/REPORT).read_text(encoding='utf-8')+'\n'+'\n'.join(details),encoding='utf-8')
 progress=['# ERYE-210 当前测试进度','',summary,'',f'[本轮报告]({REPORT}) · [本轮结构化结果]({STATE})。','','| 用例 | 当前状态 | 说明 |','|---|---|---|']
 for c in cases:progress.append(f"| {c['id']} | {c['status']} | {c.get('actual',c.get('reason','')).replace('|','／').replace(chr(10),' ')} |")
 (DOC/'execution-status-current.md').write_text('\n'.join(progress)+'\n',encoding='utf-8')
 registry=ROOT/'docs/cases/registry.yaml';text=registry.read_text(encoding='utf-8')
 for id,r in updated.items():
  match=re.search(r'^'+id+r':\n(?:(?!^\S).*(?:\n|$))*',text,re.M);item=yaml.safe_load(match.group());item[id].update(execution_status=r['status'],execution_note=r['actual'],execution_batch=r['sourceBatch'],execution_report='docs/cases/requirements/ERYE-210/'+REPORT);text=text[:match.start()]+yaml.safe_dump(item,allow_unicode=True,sort_keys=False)+text[match.end():]
 registry.write_text(text,encoding='utf-8')
 meta=DOC/'meta.yaml';text=meta.read_text(encoding='utf-8');start=text.index('execution_status:');end=text.index('\ndefinition_update_016:');part=text[start:end]
 for key,value in {'batch':'prod-blocked-rerun-20261201','result':state['result'],'latest_batch_counts':json.dumps(batch_counts),'current_counts':json.dumps(counts),'report':REPORT,'note':json.dumps(summary,ensure_ascii=False)}.items():part=re.sub(r'^  '+key+r':.*$',lambda _,key=key,value=value:'  '+key+': '+value,part,flags=re.M)
 text=text[:start]+part+text[end:];yaml.safe_load(text);meta.write_text(text,encoding='utf-8')
 # Reuse the existing bounded atomic marker update, touching only this rerun's block.
 import importlib.util
 spec=importlib.util.spec_from_file_location('archive210',ROOT/'tools/editor/archive-erye210-latest-20261130.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
 for name in ['docs/testing-progress.md','docs/verification.md','docs/codex-context.md','AGENTS.md']:
  module.note(ROOT/name,summary+' [本轮报告]('+('docs/'if name=='AGENTS.md'else'')+'cases/requirements/ERYE-210/'+REPORT+')。',marker='ERYE210-BLOCKED-RERUN-20261201')
 sources_by_hash={hashlib.sha256(p.read_bytes()).hexdigest():str(p.relative_to(ROOT)).replace('\\','/')for b in RUNS.glob('prod-blocked-rerun-20261201-*')for p in b.glob('[0-9][0-9][0-9]/*.png')}
 for p in EVIDENCE.rglob('*.png'):
  digest=hashlib.sha256(p.read_bytes()).hexdigest();assert digest in sources_by_hash;native[str(p.relative_to(EVIDENCE)).replace('\\','/')]=sources_by_hash[digest]
 files=[{'path':str(p.relative_to(EVIDENCE)).replace('\\','/'),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),**({'nativeSource':native[str(p.relative_to(EVIDENCE)).replace('\\','/')]}if str(p.relative_to(EVIDENCE)).replace('\\','/')in native else{})}for p in sorted(EVIDENCE.rglob('*'))if p.is_file()and p.name!='manifest.json'];write(EVIDENCE/'manifest.json',{'date':'2026-12-01','files':files})
 print(json.dumps({'executed':len(updated),'batchCounts':batch_counts,'currentCounts':counts,'other52Unchanged':True,'cloudWrites':0},ensure_ascii=False))
if __name__=='__main__':main()
