"""Reassess existing evidence after the user's explicit removal of the hint criterion; no browser execution."""
from pathlib import Path
import hashlib,json,re,yaml

ROOT=Path(__file__).resolve().parents[2]
DOC=ROOT/'docs/cases/requirements/ERYE-210'
SOURCE=ROOT/'reports/editor-210/prod-latest-20261130-04/015'
VERSION='v4-split-disable-without-hint-20261201'
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def write(p,obj):p.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

def main():
 raw=read(SOURCE/'result.json');assert raw['id']=='ERYE210-015'and raw['status']=='Failed'
 checks={c['stage']:c for c in raw['checks']}
 assert set(checks)=={'no-selection','valid-selection-split','undo-restored'}
 assert checks['no-selection']['disabled']and checks['undo-restored']['restored']
 split=checks['valid-selection-split'];assert abs(split['at']-12)<.2 and split['seconds']==20
 first,second=split['parts'];assert first[0]==0 and first[2]==0 and second[1]==20
 assert abs(first[1]-second[0])<1e-6 and abs(second[2]-first[1])<1e-6
 def specs(node):
  yield from node.get('specs',[])
  for suite in node.get('suites',[]):yield from specs(suite)
 matched=[s for s in specs(read(SOURCE.parent/'playwright.json'))if 'ERYE210-015 'in s['title']];assert len(matched)==1
 errors=[e['message']for t in matched[0]['tests']for result in t['results']for e in result.get('errors',[])]
 assert len(errors)==1 and '缺选区应明确提示先选择片段'in errors[0],errors
 history=DOC/'execution-history-before-015-review-20261201.json'
 if not history.exists():
  previous=read(DOC/'execution-status-current.json');assert next(c for c in previous['cases']if c['id']=='ERYE210-015')['status']=='Failed'
  write(history,previous)
 before=read(history);assert before['counts']=={'Passed':51,'Failed':1,'Blocked':4,'Not Applicable':0,'Not Run':0}
 original=SOURCE/'business-assessment-before-20261201.json'
 if not original.exists():
  assessment=read(SOURCE/'business-assessment.json');assert assessment['status']=='Failed';write(original,assessment)
 screenshot=SOURCE/'015-undo-restored.png';assert screenshot.exists()
 assessment={
  'id':'ERYE210-015','rawRunnerStatus':'Failed','status':'Passed','reason':'',
  'actual':'2026-12-01用户确认禁用无需提示，依据11月30日原始实测复核为Passed：未选片段时分割按钮禁用；选中后约12.03秒分割，两段来自原片且总长20秒；一次撤销恢复分割前音视频。本次未重跑，原Failed及截图保留历史，不表示产品修复。',
  'screenshot':screenshot.name,'screenshotSha256':hashlib.sha256(screenshot.read_bytes()).hexdigest(),
  'basis':'用户明确取消唯一失败验收项；原始运行仅提示断言失败，分割和撤销均已实际执行并通过。',
  'rawResultSha256':hashlib.sha256((SOURCE/'result.json').read_bytes()).hexdigest(),
  'criteriaRevision':{
   'date':'2026-12-01','version':VERSION,'previousStatus':'Failed','browserRun':False,
   'summary':'用户取消015禁用提示要求，依据11月30日原始分割及撤销证据复核为Passed；本次未重跑，原Failed保留历史。',
   'report':'revision-015-disabled-hint-20261201.md','history':history.name,
   'removedCriterion':'未选择片段时必须解释禁用原因','retainedCriteria':['未选择片段时禁用','选中后约12秒分割','原片来源与20秒总长保持','一次撤销恢复'],
  },
 }
 write(SOURCE/'business-assessment.json',assessment)
 registry=ROOT/'docs/cases/registry.yaml';text=registry.read_text(encoding='utf-8')
 block=re.search(r'^ERYE210-015:\n(?:(?!^\S).*(?:\n|$))*',text,re.M);assert block
 value=yaml.safe_load(block.group());value['ERYE210-015']['definition_version']=VERSION
 registry.write_text(text[:block.start()]+yaml.safe_dump(value,allow_unicode=True,sort_keys=False)+text[block.end():],encoding='utf-8')
 meta=DOC/'meta.yaml';text=meta.read_text(encoding='utf-8');key='definition_update_015_20261201'
 if key+':'not in text:
  text+='\n'+key+': '+json.dumps({'date':'2026-12-01','version':VERSION,'report':'revision-015-disabled-hint-20261201.md','review':'existing-20261130-evidence','browser_run':False},ensure_ascii=False)+'\n'
 yaml.safe_load(text);meta.write_text(text,encoding='utf-8')
 print(json.dumps({'id':'ERYE210-015','reassessed':'Passed','browserExecuted':False,'originalRunnerResultPreserved':True,'version':VERSION},ensure_ascii=False))

if __name__=='__main__':main()
