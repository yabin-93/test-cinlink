from pathlib import Path
import argparse,ast,collections,hashlib,json,re,yaml
R=Path(__file__).resolve().parents[2];D=R/'docs/cases/requirements/ERYE-210';E=D/'evidence-latest-production-20261130'
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def main():
 parser=argparse.ArgumentParser();parser.add_argument('--partial',action='store_true');args=parser.parse_args();cur=read(D/'execution-status-current.json');state=read(D/'execution-status-latest-production-20261130.json');prior=read(D/'execution-history-before-latest-20261130.json')
 assert len(cur['cases'])==56 and{c['id']for c in cur['cases']}=={f'ERYE210-{i:03}'for i in range(1,57)}
 counts={s:sum(c['status']==s for c in cur['cases'])for s in ['Passed','Failed','Blocked','Not Applicable','Not Run']};assert counts==cur['counts']==state['counts']
 if not args.partial:assert state['result']=='Completed'and state['executed']==56 and counts['Not Run']==0
 old={c['id']:c for c in prior['cases']}
 for c in cur['cases']:
  for key in ['cloudDefect','cloudSync','historicalDefect','deferredCoverage']:
   if key in old[c['id']]:assert c[key]==old[c['id']][key],(c['id'],key)
 assert next(c for c in cur['cases']if c['id']=='ERYE210-014')['deferredCoverage']['status']=='待覆盖'
 registry_text=(R/'docs/cases/registry.yaml').read_text(encoding='utf-8');reg={}
 # Validate this requirement's owned blocks. An existing unrelated ERYE237-028
 # indentation problem must not be rewritten as a side effect of this rerun.
 for c in cur['cases']:
  block=re.search(r'^'+c['id']+r':\n(?:(?!^\S).*(?:\n|$))*',registry_text,re.M);reg.update(yaml.safe_load(block.group()))
 assert all(reg[c['id']]['execution_status']==c['status']for c in cur['cases'])
 meta=yaml.safe_load((D/'meta.yaml').read_text(encoding='utf-8'));assert meta['active_case_count']==56 and meta['automation']['connected']==56 and meta['execution_status']['current_counts']==counts
 manifest=read(E/'manifest.json');screens=0
 for f in manifest['files']:
  p=E/f['path'];assert p.stat().st_size==f['bytes']and hashlib.sha256(p.read_bytes()).hexdigest()==f['sha256'],p
  if p.suffix=='.png':
   screens+=1;assert'nativeSource'in f,p;assert p.read_bytes()==(R/f['nativeSource']).read_bytes()
  if p.suffix in ['.md','.json']:assert not re.search(r'X-Amz-(?:Credential|Signature)|Bearer [A-Za-z0-9_-]{15,}|eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}',p.read_text(encoding='utf-8')),p
 for link in re.findall(r'\]\(([^)]+)\)',(D/'results-latest-production-20261130.md').read_text(encoding='utf-8')):
  if not link.startswith('https://')and not link.startswith('#'):assert(D/link.split('#')[0]).exists(),link
 ast.parse((R/'tools/editor/archive-erye210-latest-20261130.py').read_text(encoding='utf-8'))
 print(json.dumps({'counts':counts,'executed':state['executed'],'historyAndCloudLinksPreserved':True,'originalReadonlyStillDeferred':True,'nativeScreenshots':screens,'evidenceFiles':len(manifest['files']),'hashesAndCredentialScan':'passed'},ensure_ascii=False))
if __name__=='__main__':main()
