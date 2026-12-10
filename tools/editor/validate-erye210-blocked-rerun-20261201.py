from pathlib import Path
import argparse,ast,hashlib,json,re,yaml
ROOT=Path(__file__).resolve().parents[2];DOC=ROOT/'docs/cases/requirements/ERYE-210';E=DOC/'evidence-blocked-rerun-production-20261201'
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def main():
 parser=argparse.ArgumentParser();parser.add_argument('--partial',action='store_true');args=parser.parse_args()
 current=read(DOC/'execution-status-current.json');before=read(DOC/'execution-history-before-blocked-rerun-20261201.json');state=read(DOC/'execution-status-blocked-rerun-20261201.json');old={c['id']:c for c in before['cases']};updated={c['id']:c for c in state['cases']};ids={'ERYE210-011','ERYE210-017','ERYE210-052','ERYE210-056'}
 assert len(current['cases'])==56 and set(updated)<=ids
 if not args.partial:assert set(updated)==ids and state['result']=='Completed'and state['executed']==4
 counts={s:sum(c['status']==s for c in current['cases'])for s in ['Passed','Failed','Blocked','Not Applicable','Not Run']};assert counts==current['counts']==state['currentCounts']
 for c in current['cases']:
  if c['id']not in ids:assert c==old[c['id']],c['id']
  for key in ['cloudDefect','cloudSync','historicalDefect','deferredCoverage']:
   if key in old[c['id']]:assert c[key]==old[c['id']][key],(c['id'],key)
 assert next(c for c in current['cases']if c['id']=='ERYE210-015')['status']=='Passed'
 if not args.partial:
  assert updated['ERYE210-011']['status']==updated['ERYE210-017']['status']=='Passed'
  assert updated['ERYE210-052']['status']==updated['ERYE210-056']['status']=='Blocked'
  review=read(E/'052/052-export-review-audit.json');assert review['editDuringExportUnavailable']['disabled']is True and review['newExportSubmitted']is False
  assert review['visualReview']['afterMarkerAbsent']is True and review['visualReview']['marker']=='BEFORE052'
  assert review['visualReview']['frameSha256']==review['result']['frameSha256']
  frame=E/'observer-history/prod-blocked-rerun-20261201-09/052/052-export-frozen-frame.png';assert hashlib.sha256(frame.read_bytes()).hexdigest()==review['visualReview']['frameSha256']
 registry=(ROOT/'docs/cases/registry.yaml').read_text(encoding='utf-8')
 for c in current['cases']:
  block=re.search(r'^'+c['id']+r':\n(?:(?!^\S).*(?:\n|$))*',registry,re.M);assert yaml.safe_load(block.group())[c['id']]['execution_status']==c['status']
 meta=yaml.safe_load((DOC/'meta.yaml').read_text(encoding='utf-8'));assert meta['execution_status']['current_counts']==counts and meta['active_case_count']==meta['automation']['connected']==56
 screenshots=0
 for f in read(E/'manifest.json')['files']:
  p=E/f['path'];assert p.stat().st_size==f['bytes']and hashlib.sha256(p.read_bytes()).hexdigest()==f['sha256']
  if p.suffix=='.png':screenshots+=1;assert p.read_bytes()==(ROOT/f['nativeSource']).read_bytes()
  if p.suffix in['.md','.json']:assert not re.search(r'X-Amz-(?:Credential|Signature)|Bearer [A-Za-z0-9_-]{15,}|eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}',p.read_text(encoding='utf-8'))
 for link in re.findall(r'\]\(([^)]+)\)',(DOC/'results-blocked-rerun-production-20261201.md').read_text(encoding='utf-8')):
  if not link.startswith(('https://','#')):assert(DOC/link.split('#')[0]).exists(),link
 ast.parse((ROOT/'tools/editor/archive-erye210-blocked-rerun-20261201.py').read_text(encoding='utf-8'))
 print(json.dumps({'executed':state['executed'],'batchCounts':state['counts'],'currentCounts':counts,'other52Unchanged':True,'cloudLinksPreserved':True,'nativeScreenshots':screenshots,'hashesAndCredentialScan':'passed'},ensure_ascii=False))
if __name__=='__main__':main()
