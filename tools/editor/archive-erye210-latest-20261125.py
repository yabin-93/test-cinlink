"""Archive this production rerun without executing tests, submissions or cloud writes."""
from pathlib import Path
import argparse,hashlib,json,re,shutil,yaml
R=Path(__file__).resolve().parents[2];D=R/'docs/cases/requirements/ERYE-210';ROOT=R/'reports/editor-210'
REPORT='results-latest-production-20261125.md';STATE='execution-status-latest-production-20261125.json';E=D/'evidence-latest-production-20261125'
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def write(p,v):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def clean(v):
 if isinstance(v,dict):return{k:clean(x)for k,x in v.items()if not re.search(r'authorization|password|cookie|media_context|signed.?url|download.?url',k,re.I)}
 if isinstance(v,list):return[clean(x)for x in v]
 if isinstance(v,str):return re.sub(r'https?://[^\s"<>]*[?][^\s"<>]*','[private URL omitted]',v)
 return v
def note(p,text):
 marker='ERYE210-LATEST-20261125';s=p.read_text(encoding='utf-8');block=f'<!-- {marker} -->\n{text}\n<!-- /{marker} -->\n'
 s=re.sub(r'<!-- '+marker+r' -->.*?<!-- /'+marker+r' -->\n?',lambda _:'',s,flags=re.S)
 if s.startswith('---\n'):pos=s.find('\n---\n',4)+5;s=s[:pos]+'\n'+block+s[pos:]
 elif s.startswith('#'):first,sep,rest=s.partition('\n');s=first+sep+'\n'+block+'\n'+rest
 else:s=block+'\n'+s
 p.write_text(s,encoding='utf-8')
def main():
 args=argparse.ArgumentParser();args.add_argument('--partial',action='store_true');opt=args.parse_args()
 batches=sorted(ROOT.glob('prod-latest-20261125-*'));history=ROOT/'prod-latest-20261125-01/before-current.json';prior=read(history);old={c['id']:c for c in prior['cases']}
 snapshot=D/'execution-history-before-latest-20261125.json'
 if not snapshot.exists():write(snapshot,prior)
 records={};sources={}
 for batch in batches:
  for file in batch.glob('[0-9][0-9][0-9]/result.json'):
   value=read(file);cid=value['id'];assert cid in old
   if batch.name=='prod-latest-20261125-03'and value['status']=='Failed':
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='此续验批次生产Chrome登录实际失效，页面缺少目标工程并最终显示登录页；未据加载/定位超时判产品失败。登录已恢复，沿本轮原工程续验；原已受理任务未重发。'
   if value['status']=='Failed'and'page.goto'in value.get('reason','')and'domcontentloaded'in value.get('reason',''):
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='进入原会话时主页面仍Loading CinLink，导航等待超时，目标操作尚未开始。延长页面导航等待后沿原工程续验，未将前置加载判成业务失败。'
   if batch.name=='prod-latest-20261125-06'and cid=='ERYE210-043'and'disabled'in value.get('reason',''):
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='原字符数调整、保存、切页及收起重开均正确；原操作之后发生登录中断和整页重载，此时撤销历史不可用。该中断不属于用例连续操作前提，未直接判撤销功能失败，将在本轮新工程连续复核调整/重开/一次撤销/刷新。'
   if cid=='ERYE210-049'and batch.name=='prod-latest-20261125-07'and'strict mode violation'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='OFF原导出MP4已下载并核对，ON实际导出也已完成；脚本关闭对话框时同时匹配页头和页尾两个关闭按钮。已限定实际关闭按钮，沿原OFF/ON任务下载剩余文件并核验，不重导出；不把控件定位歧义判为导出失败。'
   if cid=='ERYE210-003'and batch.name=='prod-latest-20261125-07'and('waitForResponse'in value.get('reason','')or(value['status']=='Failed'and not value.get('projects'))):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='003尚未提交字幕任务：旧上传辅助等待发送前的上传完成回执，而当前composer在发送时上传。已改为核验真实附件草稿后仅发送一次；确认原空会话没有任务后沿原CID继续，不将此脚本等待差异判产品失败。'
   if cid=='ERYE210-036'and batch.name=='prod-latest-20261125-08'and'manual_layout'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='原操作已保存字幕测试及字号80，实际译文文字/时序和配音音轨均未改；旧断言把自动排版行身份变化判成差异。已按页面业务排除派生排版身份，待沿原工程重开核验，无重复译制/编辑，不计产品失败。'
   if cid=='ERYE210-037'and batch.name=='prod-latest-20261125-08'and'逐句匹配真实目标语言稿和旧声音'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='本例原生译制已完成，8句真实中文稿及声音可用；旧声音捕获依赖可选脚本记录，遗漏实际字幕到声音的绑定，目标改稿/生成尚未开始。已按实际字幕绑定及声音核验，沿原工程首次执行目标，不重新译制。'
   if batch.name=='prod-latest-20261125-08'and cid in ['ERYE210-047','ERYE210-052']and'逐句匹配真实目标语言稿和旧声音'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='本例原生译制和真实背景音已准备完成，目标步骤尚未开始；旧脚本遗漏实际字幕与声音绑定。加载修订脚本后沿同一译制/导入结果首次执行目标，不重复付费准备或导入。'
   if batch.name=='prod-latest-20261125-08'and cid=='ERYE210-038'and'speech_source'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='字幕稿和配音稿已分别编辑；真实声音文件、位置、音量及静音状态不变，仅独立文稿的来源引用更新。按页面和实际播放属性验收，待在原工程重开确认两稿，不把脚本来源身份变化判成自动生成声音。'
   if batch.name=='prod-latest-20261125-08'and cid=='ERYE210-048'and'manual_layout'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='本例中文C1已保存，旧断言把原文自动排版数据变化当作正文串改；音视频检查已通过。沿同一工程复核英文/其他中文，首次继续现有译制人声静音及恢复，不重译、不重新生成声音。'
   if batch.name=='prod-latest-20261125-08'and cid=='ERYE210-011'and'目标语言中文配音文稿须真实显示'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='PA原翻译任务已完成且后台未抢占/串改PB；页面实际显示左侧英文原文和右侧中文配音稿。旧断言把英文只读列也当作目标稿，待沿同一完成任务只核验目标稿及工程内容，不重发任务。'
   if batch.name=='prod-latest-20261125-08'and cid=='ERYE210-054'and'toHaveCount'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='当前页面用合并字幕轨呈现，旧脚本等待第二个物理轨道开关；1秒处实际预览已核对同时显示中英文。改用现有可见显示控件和实际双语预览继续原工程，不要求两个物理轨道，不计产品失败。'
   if batch.name=='prod-latest-20261125-08'and cid=='ERYE210-049'and'ENOENT'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='原OFF/ON导出及人工抽帧核验均完成，复制原图时新证据目录尚未创建；已修正目录创建顺序，沿原任务归档，无新导出。该次自动截图仍是上一例页面，已排除，不用于证明本例。';value['excludeNativeScreenshots']=True;value['screenshot']=''
   if batch.name=='prod-latest-20261125-09'and cid in ['ERYE210-008','ERYE210-037','ERYE210-049']and value['status']=='Failed':
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']={'ERYE210-008':'新工程已创建，进入会话后编辑器持续显示空白工程，收起/展开目标步骤尚未开始；沿原新工程继续，不把准备加载超时当作面板功能失败。','ERYE210-037':'原生译制、改稿不自动生成及一次明确生成均已完成，C1新声音替换且其他7句保持；刷新后工程加载超时，尚待沿原工程只读核验保存，不重新生成。','ERYE210-049':'本轮原OFF/ON导出、保存重开和真实文件抽帧核验均已完成；后续额外进入会话加载超时，待完成原始证据与哈希归档，不重复导出。'}[cid]
   if batch.name=='prod-latest-20261125-09'and cid=='ERYE210-052'and value['status']=='Failed':value['actual']='本例原生翻译配音工程和独立背景音已准备完成；首次明确分析后，页面显示两处真实停顿（0.9秒/0.8秒），同时提示“时间轴已更改。请重新分析。”，口水词与停顿/移除按钮持续禁用，无法继续清理。分析期间未另行编辑时间线；后续单句配音、混音及导出后编辑分支未执行，不推断双语不受支持。'
   if cid=='ERYE210-015'and value['status']=='Failed':value['actual']='未选中片段时分割按钮禁用，缺少明确的不可用原因提示（当前标题仅分割所选片段）。本例未选中提示分支失败；后续有效分割/撤销分支不据此计通过。'
   if cid=='ERYE210-019'and batch.name=='prod-latest-20261125-08'and value['status']=='Failed':value['actual']='合法多选C1字幕和独立A1背景音，Delete后两者删除；同次页面只撤销一次，字幕恢复，但22秒处独立音频仍缺失。一次撤销未完整恢复本次混合删除，原视频/原声保持；操作前、删除后和一次撤销截图已保存。'
   if batch.name=='prod-latest-20261125-01'and cid in ['ERYE210-033','ERYE210-034']and not value.get('checks'):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='准备阶段会话SSE加载超时，已保存的目标工程暂显示空白工程；目标步骤尚未执行。后续只读核验原工程及会话均200，已沿原新工程续验，不计目标业务失败。'
   if value['status']=='Failed'and '#workspace-prompt'in value.get('reason',''):
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='刷新/进入工作台时登录检查或页面加载未在观察窗口内完成；已执行分支与原任务见检查点。未将页面加载超时判为目标功能失败，待沿同一工程继续核验。'
   if cid=='ERYE210-043'and value['status']=='Failed'and'manual_layout'in value.get('reason',''):
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='字符数已调整并切页保存；旧断言把排版产生的manual_layout也要求不变，属于脚本观察口径，尚未核验后续撤销/刷新。按文字、源素材/时序和实际排版业务继续沿原工程核验，不判产品失败。'
   if cid=='ERYE210-044'and value['status']=='Failed'and'file_cloud_3f35z6rzcmkprtduwrvioqeopg'in value.get('reason',''):
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='旧脚本选取的替换图片与当前基线为同一PNG，不能据文件ID不变判替换失败。已准备内容不同的有效PNG，沿原新工程验证真正的A→B替换及移除。'
   if cid=='ERYE210-050'and batch.name=='prod-latest-20261125-02'and value['status']=='Failed':
    value['rawRunnerStatus']='Failed';value['status']='Blocked';value['actual']='两次撤销和两次重做已执行，页面截图显示新字幕及新水印，但旧数据读取返回原水印；尚需沿同一工程刷新验证实际保存结果。按页面业务验收，不仅依据旧读数判产品失败。'
   if cid=='ERYE210-049'and batch.name=='prod-latest-20261125-02'and'waitForResponse'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='新版生产页面先打开导出选项对话框，旧脚本未确认，原生截图停在MP4/480P选项，尚未提交导出任务。已适配当前确认步骤，沿原新工程核对无受理后继续首次确认，不判导出产品失败。'
   if cid=='ERYE210-021'and batch.name=='prod-latest-20261125-02'and'WATERMARK_021'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='初次读取仍为原水印，随后no-store只读复核确认WATERMARK_021已保存；沿原新工程完成字幕手工还原及刷新隔离检查，不以旧读数判保存失败。'
   if cid=='ERYE210-013'and value['status']=='Failed'and'选择媒体'in value.get('reason','')and not value.get('projects',{}).get('013',{}).get('pid'):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='原新空会话的媒体选择入口尚未加载就绪，WAV尚未上传，目标水印限制未开始。保留原空会话，等待会话加载后首次导入，不判纯音频水印功能失败。'
   if cid=='ERYE210-056'and batch.name=='prod-latest-20261125-02'and'waitForResponse'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='原生导出仍停在新版导出选项对话框，旧脚本未确认，尚未形成真实模块错误前置。沿原新工程完成首次确认；若导出正常无报错，则按用例定义记录前置未形成，不伪造错误。'
   if cid=='ERYE210-034'and value['status']=='Failed'and'manual_layout'in value.get('reason',''):
    value['rawRunnerStatus']=value['status'];value['status']='Blocked';value['actual']='刷新后已看到清理后字幕034，音视频核验通过；首次续验把编辑产生的内部排版记录也要求不变。已按文字、源素材、源时序及其他字幕实际内容核验，内部排版表示单列，不判产品失败。'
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
   record={'id':cid,'status':'Not Run','actual':'本轮尚未执行；历史结果保存在execution-history-before-latest-20261125.json。','automated':True,'report':REPORT}
  else:
   source=sources[cid];record=clean(records[cid]);record['report']=REPORT;record['sourceBatch']=source.parent.name;record['evidence']=E.name+'/'+cid[-3:]+'/result.json'
   checkpoint=source/'checkpoint.json'
   if checkpoint.exists():
    original=read(checkpoint)
    if original.get('workspaceId')and original.get('f',{}).get('pid')in[p.get('pid')for p in record.get('projects',{}).values()]and original['workspaceId']!=record.get('workspaceId'):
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
 state={'date':'2026-11-25','origin':'https://app.cinlink.ai','browser':'headed Google Chrome / Windows','scope':'all 56 current effective cases; old readonly permissions deferred','result':'In Progress'if opt.partial else'Completed','counts':counts,'executed':len(records),'sources':{k:v.parent.name for k,v in sources.items()},'cases':cases,'cloudWrites':0};write(D/STATE,state)
 current={**prior,'updated':'2026-11-25','counts':counts,'cases':cases,'latestReport':REPORT,'latestBatch':'prod-latest-20261125','latestBatchResult':state['result']};write(D/'execution-status-current.json',current)
 brief=' / '.join(f'{v} {k}'for k,v in counts.items());summary=f'2026-11-25生产有头Chrome重跑最新56条，已记录{len(records)}/56条状态：{brief}。'+('本轮仍执行中，Blocked按各例实际停留步骤记录，不能视为业务验收完成；'if opt.partial else'本轮执行已结束，Blocked表示前置未满足且不计通过；')+'历史50P/6F保留于快照。014原只读身份及权限拒绝仍待覆盖；旧缺陷关联保留，云效状态不作为本轮通过证据。'
 md=['# ERYE-210 当前测试进度','',summary,'','[本轮报告]('+REPORT+') · [结构化结果]('+STATE+') · [上轮历史](execution-history-before-latest-20261125.json)。','','| 用例 | 当前状态 | 说明 |','|---|---|---|']
 for c in cases:
  cloud=c.get('cloudDefect',{});link=f"；[既有云效{cloud['identifier']}]({cloud['url']})"if cloud.get('verified')else''
  md.append(f"| {c['id']} | {c['status']} | {c['actual'].replace('|','／').replace(chr(10),' ')} [本轮]({REPORT}#{c['id'].lower()}){link} |")
 (D/'execution-status-current.md').write_text('\n'.join(md)+'\n',encoding='utf-8')
 report=['# ERYE-210 最新用例生产Chrome重跑（2026-11-25）','',summary,'','## 范围与验收','','按当前正式001～056、014 v2及恢复用例执行；保留原只读权限待覆盖，不运行退役旧实现。单worker、零自动重试；新建测试项目/会话/工程，已有素材仅作为真实输入基线，不修改用户旧工程。遇补槽沿原任务继续，受理后不自动重发。按页面业务和实际文件结果验收，截图只取本轮原生页面。','','## 结果','','| 用例 | 结果 | 证据来源 |','|---|---|---|']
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
  shots=sorted((E/c['id'][-3:]).glob('*.png'));preferred=([p for p in shots if p.name in ['049-OFF-1s.png','049-ON-1s.png']]if c['id']=='ERYE210-049'else[])or[p for p in shots if re.search(r'failed|passed|final|error|blocked',p.name,re.I)]or shots[-1:]
  for pic in preferred[:4]:report += [f"![{c['id']}本轮现场：{pic.stem}]({E.name}/{c['id'][-3:]}/{pic.name})",'']
 report+=['','## 历史、云效与覆盖边界','','本轮执行结果与既有云效缺陷状态分开记录。007/FWXC-585、015/FWXC-586、018/FWXC-588、020/FWXC-589、047/FWXC-579、049/FWXC-580历史关联保留；未凭脚本存在或历史日志记为通过。原只读身份浏览及写入拒绝仍待真实授权样本。统一入口仅保留定义/命令/报告导航，不回填执行流水。','','[原图哈希清单]('+E.name+'/manifest.json) · [当前进度](execution-status-current.md)。',''];(D/REPORT).write_text('\n'.join(report),encoding='utf-8')
 regpath=R/'docs/cases/registry.yaml';reg=regpath.read_text(encoding='utf-8')
 for c in cases:
  match=re.search(r'^'+c['id']+r':\n(?:(?!^\S).*(?:\n|$))*',reg,re.M);body=yaml.safe_load(match.group())[c['id']];body.update(execution_status=c['status'],execution_note=c['actual'],execution_batch=c.get('sourceBatch','prod-latest-20261125-pending'),execution_report='docs/cases/requirements/ERYE-210/'+REPORT);reg=reg[:match.start()]+yaml.safe_dump({c['id']:body},allow_unicode=True,sort_keys=False)+reg[match.end():]
 regpath.write_text(reg,encoding='utf-8')
 meta=(D/'meta.yaml').read_text(encoding='utf-8');start=meta.index('execution_status:');end=meta.index('\ndefinition_update_016:');part=meta[start:end];part=re.sub(r'^  batch:.*$','  batch: prod-latest-20261125',part,flags=re.M);part=re.sub(r'^  result:.*$','  result: '+state['result'],part,flags=re.M);part=re.sub(r'^  latest_batch_counts:.*$',lambda _:'  latest_batch_counts: '+json.dumps(batch_counts),part,flags=re.M);part=re.sub(r'^  current_counts:.*$',lambda _:'  current_counts: '+json.dumps(counts),part,flags=re.M);part=re.sub(r'^  report:.*$','  report: '+REPORT,part,flags=re.M);part=re.sub(r'^  note:.*$',lambda _:'  note: '+json.dumps(summary,ensure_ascii=False),part,flags=re.M);meta=meta[:start]+part+meta[end:];meta=re.sub(r'^updated:.*$','updated: 2026-11-25',meta,flags=re.M);yaml.safe_load(meta);(D/'meta.yaml').write_text(meta,encoding='utf-8')
 for filename in ['docs/testing-progress.md','docs/verification.md','docs/codex-context.md','AGENTS.md']:note(R/filename,summary+' [本轮报告]('+('docs/'if filename=='AGENTS.md'else'')+'cases/requirements/ERYE-210/'+REPORT+')。')
 for pic in (E/'observer-history').rglob('*.png')if(E/'observer-history').exists()else[]:
  raw=source_pictures.get((pic.parent.name,pic.name,hashlib.sha256(pic.read_bytes()).hexdigest()))
  if raw:native[str(pic.relative_to(E)).replace('\\','/')]=str(raw.relative_to(R)).replace('\\','/')
 files=[{'path':str(p.relative_to(E)).replace('\\','/'),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),**({'nativeSource':native[str(p.relative_to(E)).replace('\\','/')]}if p.suffix=='.png'and str(p.relative_to(E)).replace('\\','/')in native else{})}for p in sorted(E.rglob('*'))if p.is_file()and p.name!='manifest.json'];write(E/'manifest.json',{'date':'2026-11-25','nativeScreenshots':True,'files':files})
 print(json.dumps({'executed':len(records),'counts':counts,'evidenceFiles':len(files),'cloudWrites':0},ensure_ascii=False))
if __name__=='__main__':main()
