"""Archive this production rerun without executing tests, submissions or cloud writes."""
from pathlib import Path
import argparse,hashlib,json,re,shutil,yaml,os,time
R=Path(__file__).resolve().parents[2];D=R/'docs/cases/requirements/ERYE-210';ROOT=R/'reports/editor-210'
REPORT='results-latest-production-20261130.md';STATE='execution-status-latest-production-20261130.json';E=D/'evidence-latest-production-20261130'
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def write(p,v):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def clean(v):
 if isinstance(v,dict):return{k:clean(x)for k,x in v.items()if not re.search(r'authorization|password|cookie|media_context|signed.?url|download.?url',k,re.I)}
 if isinstance(v,list):return[clean(x)for x in v]
 if isinstance(v,str):return re.sub(r'https?://[^\s"<>]*[?][^\s"<>]*','[private URL omitted]',v)
 return v
def note(p,text,marker='ERYE210-LATEST-20261130'):
 block=f'<!-- {marker} -->\n{text}\n<!-- /{marker} -->\n';temp=p.with_name(p.name+f'.erye210-{os.getpid()}.tmp')
 for attempt in range(5):
  original=p.read_bytes();s=original.decode('utf-8')
  s=re.sub(r'<!-- '+marker+r' -->.*?<!-- /'+marker+r' -->\n?',lambda _:'',s,flags=re.S)
  if s.startswith('---\n'):pos=s.find('\n---\n',4)+5;s=s[:pos]+'\n'+block+s[pos:]
  elif s.startswith('#'):first,sep,rest=s.partition('\n');s=first+sep+'\n'+block+'\n'+rest
  else:s=block+'\n'+s
  try:
   temp.write_text(s,encoding='utf-8')
   if p.read_bytes()!=original:temp.unlink();time.sleep(.1);continue
   os.replace(temp,p);return
  except OSError:
   if temp.exists():temp.unlink()
   if attempt==4:raise
   time.sleep(.2)
 raise RuntimeError('Shared progress file kept changing; existing content was preserved: '+str(p))
def main():
 args=argparse.ArgumentParser();args.add_argument('--partial',action='store_true');opt=args.parse_args()
 batches=sorted(ROOT.glob('prod-latest-20261130-*'));history=ROOT/'prod-latest-20261130-01/before-current.json';prior=read(history);old={c['id']:c for c in prior['cases']}
 snapshot=D/'execution-history-before-latest-20261130.json'
 if not snapshot.exists():write(snapshot,prior)
 preparations_file=ROOT/'prod-latest-20261130-03/original-preparation-status.json'
 preparations=read(preparations_file)if preparations_file.exists()else{'cases':[]}
 preparation_status={c['id']:c for c in preparations['cases']}
 records={};sources={}
 for batch in batches:
  runner_errors={}
  def errors(suites):
   for suite in suites:
    for spec in suite.get('specs',[]):
     match=re.search(r'ERYE210-(\d+)',spec.get('title',''))
     if match:
      messages=[e.get('message','') for t in spec.get('tests',[]) for r in t.get('results',[]) for e in r.get('errors',[])]
      if messages:runner_errors['ERYE210-'+match[1]]=re.sub(r'\x1b\[[0-9;]*m','',messages[0])[:2200]
    errors(suite.get('suites',[]))
  if (batch/'playwright.json').exists():
   try:errors(read(batch/'playwright.json').get('suites',[]))
   except json.JSONDecodeError:pass
  for file in batch.glob('[0-9][0-9][0-9]/result.json'):
   value=read(file);cid=value['id'];assert cid in old
   if not value.get('reason') and cid in runner_errors:value['reason']=runner_errors[cid]
   assessment=file.parent/'business-assessment.json'
   if assessment.exists():
    review=read(assessment);assert review['id']==cid and review['rawRunnerStatus']==value['status']
    picture=file.parent/review['screenshot'];assert picture.exists()and hashlib.sha256(picture.read_bytes()).hexdigest()==review['screenshotSha256']
    value['rawRunnerStatus']=value['status'];value['rawRunnerReason']=value.get('reason','');value['status']=review['status'];value['reason']=review['reason'];value['actual']=review['actual'];value['businessAssessment']=review
    if review.get('criteriaRevision'):value['acceptanceReview']=review['criteriaRevision']
   if batch.name=='prod-latest-20261130-01'and cid=='ERYE210-001'and value['status']=='Failed'and not value.get('checks')and'ERYE210-INPUT-'in value.get('reason',''):
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='本例独立工程已保存，但准备阶段页面仍选中素材基线，目标五入口步骤尚未开始。已适配当前原生客户端及工程选择器，沿原独立工程续验；此条保留为准备历史，不判五入口业务失败。'
   if cid[-3:]in preparation_status and value['status']=='Blocked':
    observed=preparation_status[cid[-3:]];stage=next((x['name']for x in observed['stages']if x['status']=='running'),'准备中')
    if observed['status']=='running':
     value['actual']='本例独立翻译配音前置的原任务仍在“'+stage+'”阶段，尚未形成稳定完成基线；目标页面步骤未执行。保留原任务和工程，不重复提交，不用普通字幕或其他用例的产物代替。'
     value['preparationObservation']={'runId':observed['runId'],'projectId':observed['projectId'],'status':observed['status'],'stage':stage,'observedAt':preparations.get('observedAt')}
   if cid=='ERYE210-004'and value['status']=='Blocked'and(file.parent/'004-preparation-stall-audit.json').exists():
    audit=read(file.parent/'004-preparation-stall-audit.json');value['preparationStallAudit']=audit
    if audit['status']=='running':value['actual']='本例已建立原片时间线及英中双语字幕，原准备任务在“制作普通话配音”持续进行；'+str(audit['elapsedSeconds'])+'秒观察时仍无就绪配音声音，句子选择/定位目标步骤尚未执行。原任务未重发，现场原图已保存。'
   if cid not in records or value['finishedAt']>records[cid]['finishedAt']:records[cid]=value;sources[cid]=file.parent
 assert records,'No actual new results to archive'
 if not opt.partial:assert len(records)==56,f'Only {len(records)}/56 finished; use --partial for an unfinished batch'
 E.mkdir(parents=True,exist_ok=True);cases=[];native={}
 source_pictures={}
 for batch in batches:
  for pic in batch.glob('[0-9][0-9][0-9]/*.png'):
   source_pictures[(pic.parent.name,pic.name,hashlib.sha256(pic.read_bytes()).hexdigest())]=pic
 for cid in sorted(old):
  if cid not in records:
   record={'id':cid,'status':'Not Run','actual':'本轮尚未执行；历史结果保存在execution-history-before-latest-20261130.json。','automated':True,'report':REPORT}
  else:
   source=sources[cid];record=clean(records[cid]);record['report']=REPORT;record['sourceBatch']=source.parent.name;record['evidence']=E.name+'/'+cid[-3:]+'/result.json'
   checkpoint=source/'checkpoint.json'
   if checkpoint.exists():
    original=read(checkpoint)
    if original.get('workspaceId')and(original.get('f',{}).get('pid')in[p.get('pid')for p in record.get('projects',{}).values()]or original.get('f',{}).get('cid')in[p.get('cid')for p in record.get('projects',{}).values()])and original['workspaceId']!=record.get('workspaceId'):
     record['runnerWorkspaceId']=record.get('workspaceId');record['workspaceId']=original['workspaceId'];record['workspaceProvenance']='使用本例原生准备检查点的实际工程工作区；runner工作区另列。'
   record['actual']=record.get('actual')or('当前生产Chrome已完成本例所有脚本验收步骤；详见逐项检查和本轮截图。'if record['status']=='Passed'else record.get('reason')or'本轮执行未通过，见原始断言和页面截图；具体业务现象仍需逐项审核。')
   folder=E/cid[-3:];folder.mkdir(parents=True,exist_ok=True)
   current_names=set()if record.get('excludeNativeScreenshots')else{p.name for p in source.glob('*.png')}
   for oldpic in folder.glob('*.png'):
    if oldpic.name not in current_names or oldpic.read_bytes()!=(source/oldpic.name).read_bytes():
     digest=hashlib.sha256(oldpic.read_bytes()).hexdigest();raw=source_pictures.get((cid[-3:],oldpic.name,digest));history_folder=E/'observer-history'/(raw.parent.parent.name if raw else'prior-archive')/cid[-3:];history_folder.mkdir(parents=True,exist_ok=True)
     target=history_folder/oldpic.name
     assert oldpic.resolve().is_relative_to(E.resolve())and target.resolve().is_relative_to(E.resolve())
     if target.exists():assert target.read_bytes()==oldpic.read_bytes();oldpic.unlink()
     else:oldpic.rename(target)
     if raw:native[str(target.relative_to(E)).replace('\\','/')]=str(raw.relative_to(R)).replace('\\','/')
   for pic in []if record.get('excludeNativeScreenshots')else source.glob('*.png'):
    shutil.copyfile(pic,folder/pic.name);native[str((folder/pic.name).relative_to(E)).replace('\\','/')]=str(pic.relative_to(R)).replace('\\','/')
   for proof in source.glob('*audit*.json'):write(folder/proof.name,clean(read(proof)))
   write(folder/'result.json',record)
  for key in ['cloudDefect','cloudSync','historicalDefect','deferredCoverage']:
   if key in old[cid]:record[key]=old[cid][key]
  if cid in records:write(E/cid[-3:]/'result.json',record)
  cases.append(record)
 counts={s:sum(c['status']==s for c in cases)for s in ['Passed','Failed','Blocked','Not Applicable','Not Run']};batch_counts={s:sum(c['status']==s for c in cases if c['id']in records)for s in counts}
 acceptance_reviews=[{'id':c['id'],**c['acceptanceReview']}for c in cases if c.get('acceptanceReview')]
 updated=max(['2026-11-30']+[r['date']for r in acceptance_reviews])
 state={'date':'2026-11-30','origin':'https://app.cinlink.ai','browser':'headed Google Chrome / Windows','scope':'all 56 current effective cases; old readonly permissions deferred','result':'In Progress'if opt.partial else'Completed','counts':counts,'executed':len(records),'sources':{k:v.parent.name for k,v in sources.items()},'cases':cases,'cloudWrites':0};write(D/STATE,state)
 if acceptance_reviews:state['acceptanceReviews']=acceptance_reviews;write(D/STATE,state)
 current={**prior,'updated':updated,'counts':counts,'cases':cases,'latestReport':REPORT,'latestBatch':'prod-latest-20261130','latestBatchResult':state['result']};write(D/'execution-status-current.json',current)
 brief=' / '.join(f'{v} {k}'for k,v in counts.items());summary=f'2026-11-30生产有头Chrome重跑最新56条，已记录{len(records)}/56条状态：{brief}。'+('本轮仍执行中，Blocked按各例实际停留步骤记录，不能视为业务验收完成；'if opt.partial else'本轮执行已结束，Blocked表示前置未满足且不计通过；')+'11月25日历史47P/3F/6B保留于快照。014原只读身份及权限拒绝仍待覆盖；旧缺陷关联保留，云效状态不作为本轮通过证据。'
 for review in acceptance_reviews:summary+=' '+review['date']+'：'+review['summary']
 md=['# ERYE-210 当前测试进度','',summary,'','[本轮报告]('+REPORT+') · [结构化结果]('+STATE+') · [上轮历史](execution-history-before-latest-20261130.json)。','','| 用例 | 当前状态 | 说明 |','|---|---|---|']
 for c in cases:
  cloud=c.get('cloudDefect',{});link=f"；[既有云效{cloud['identifier']}]({cloud['url']})"if cloud.get('verified')else''
  md.append(f"| {c['id']} | {c['status']} | {c['actual'].replace('|','／').replace(chr(10),' ')} [本轮]({REPORT}#{c['id'].lower()}){link} |")
 (D/'execution-status-current.md').write_text('\n'.join(md)+'\n',encoding='utf-8')
 report=['# ERYE-210 最新用例生产Chrome重跑（2026-11-30）','',summary,'','## 范围与验收','','按当前正式001～056、014 v2及恢复用例执行；保留原只读权限待覆盖，不运行退役旧实现。单worker、零自动重试；新建测试项目/会话/工程，已有素材仅作为真实输入基线，不修改用户旧工程。遇补槽沿原任务继续，受理后不自动重发。按页面业务和实际文件结果验收，截图只取本轮原生页面。','','## 未通过与阻塞','']
 for c in cases:
  if c['status']in['Failed','Blocked']:report.append(f"- [{c['id']}](#{c['id'].lower()})：**{c['status']}**。{c['actual'].replace(chr(10),' ')}")
 report+=['','## 结果','','| 用例 | 结果 | 证据来源 |','|---|---|---|']
 if acceptance_reviews:
  pos=report.index('## 结果');report[pos:pos]=['## 验收口径复核','']+[f"- {r['date']}：{r['summary']} [复核依据]({r['report']})。"for r in acceptance_reviews]+['']
 for c in cases:report.append(f"| [{c['id']}](#{c['id'].lower()}) | {c['status']} | {c.get('sourceBatch','尚未完成')} |")
 for c in cases:
  report+=['',f"## {c['id']}",'',f"**{c['status']}**。{c['actual']}",'']
  if c['id']not in records:continue
  for key,loc in c.get('projects',{}).items():
   if loc.get('pid'):report.append(f"工程`{loc['pid']}`（{loc.get('name','')}）；会话https://app.cinlink.ai/c/{loc.get('cid','')}。")
  checks=c.get('checks',[]);report+=['',f'本轮记录{len(checks)}个检查点；完整步骤按[当前用例](cases.md#'+c['id'].lower()+')及唯一脚本定义执行。']
  for check in checks:
   if isinstance(check,dict)and'stage'in check:report.append('- '+str(check['stage']))
  report+=['',f"[脱敏逐项记录]({E.name}/{c['id'][-3:]}/result.json)",'']
  shots=sorted((E/c['id'][-3:]).glob('*.png'));preferred=([p for p in shots if p.name==c.get('businessAssessment',{}).get('screenshot')]if c.get('businessAssessment')else[])or([p for p in shots if p.name in ['049-OFF-1s.png','049-ON-1s.png']]if c['id']=='ERYE210-049'else[])or[p for p in shots if re.search(r'failed|passed|final|error|blocked',p.name,re.I)]or shots[-1:]
  for pic in preferred[:4]:report += [f"![{c['id']}本轮现场：{pic.stem}]({E.name}/{c['id'][-3:]}/{pic.name})",'']
 report+=['','## 历史、云效与覆盖边界','','本轮执行结果与既有云效缺陷状态分开记录。007/FWXC-585、015/FWXC-586、018/FWXC-588、020/FWXC-589、047/FWXC-579、049/FWXC-580历史关联保留；未凭脚本存在或历史日志记为通过。原只读身份浏览及写入拒绝仍待真实授权样本。统一入口仅保留定义/命令/报告导航，不回填执行流水。','','[原图哈希清单]('+E.name+'/manifest.json) · [当前进度](execution-status-current.md)。',''];(D/REPORT).write_text('\n'.join(report),encoding='utf-8')
 regpath=R/'docs/cases/registry.yaml';reg=regpath.read_text(encoding='utf-8')
 for c in cases:
  match=re.search(r'^'+c['id']+r':\n(?:(?!^\S).*(?:\n|$))*',reg,re.M);body=yaml.safe_load(match.group())[c['id']];body.update(execution_status=c['status'],execution_note=c['actual'],execution_batch=c.get('sourceBatch','prod-latest-20261130-pending'),execution_report='docs/cases/requirements/ERYE-210/'+REPORT);reg=reg[:match.start()]+yaml.safe_dump({c['id']:body},allow_unicode=True,sort_keys=False)+reg[match.end():]
 regpath.write_text(reg,encoding='utf-8')
 meta=(D/'meta.yaml').read_text(encoding='utf-8');start=meta.index('execution_status:');end=meta.index('\ndefinition_update_016:');part=meta[start:end];part=re.sub(r'^  batch:.*$','  batch: prod-latest-20261130',part,flags=re.M);part=re.sub(r'^  result:.*$','  result: '+state['result'],part,flags=re.M);part=re.sub(r'^  latest_batch_counts:.*$',lambda _:'  latest_batch_counts: '+json.dumps(batch_counts),part,flags=re.M);part=re.sub(r'^  current_counts:.*$',lambda _:'  current_counts: '+json.dumps(counts),part,flags=re.M);part=re.sub(r'^  report:.*$','  report: '+REPORT,part,flags=re.M);part=re.sub(r'^  note:.*$',lambda _:'  note: '+json.dumps(summary,ensure_ascii=False),part,flags=re.M);meta=meta[:start]+part+meta[end:];meta=re.sub(r'^updated:.*$','updated: 2026-11-30',meta,flags=re.M);yaml.safe_load(meta);(D/'meta.yaml').write_text(meta,encoding='utf-8')
 if acceptance_reviews:
  metapath=D/'meta.yaml';metapath.write_text(re.sub(r'^updated:.*$','updated: '+updated,metapath.read_text(encoding='utf-8'),flags=re.M),encoding='utf-8')
 for filename in ['docs/testing-progress.md','docs/verification.md','docs/codex-context.md','AGENTS.md']:note(R/filename,summary+' [本轮报告]('+('docs/'if filename=='AGENTS.md'else'')+'cases/requirements/ERYE-210/'+REPORT+')。')
 for pic in (E/'observer-history').rglob('*.png')if(E/'observer-history').exists()else[]:
  raw=source_pictures.get((pic.parent.name,pic.name,hashlib.sha256(pic.read_bytes()).hexdigest()))
  if raw:native[str(pic.relative_to(E)).replace('\\','/')]=str(raw.relative_to(R)).replace('\\','/')
 files=[{'path':str(p.relative_to(E)).replace('\\','/'),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),**({'nativeSource':native[str(p.relative_to(E)).replace('\\','/')]}if p.suffix=='.png'and str(p.relative_to(E)).replace('\\','/')in native else{})}for p in sorted(E.rglob('*'))if p.is_file()and p.name!='manifest.json'];write(E/'manifest.json',{'date':'2026-11-30','nativeScreenshots':True,'files':files})
 print(json.dumps({'executed':len(records),'counts':counts,'evidenceFiles':len(files),'cloudWrites':0},ensure_ascii=False))
if __name__=='__main__':main()
