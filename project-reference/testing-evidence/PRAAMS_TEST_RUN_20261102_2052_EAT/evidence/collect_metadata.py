from pathlib import Path
import json,hashlib,subprocess,zipfile,xml.etree.ElementTree as ET
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent;repo=Path(r'C:\Users\imkin\Desktop\PRAAMS')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def git(*args):
 r=subprocess.run(['git','-C',str(repo),*args],capture_output=True,text=True);assert r.returncode==0,r.stderr;return r.stdout.strip()
packages={}
for name in ['next','react','react-dom','@supabase/ssr','@supabase/supabase-js','typescript','zod','eslint','tsx']:
 p=repo/'node_modules'/name/'package.json';packages[name]=json.loads(p.read_text())['version'] if p.exists() else None
refs={}
for name in ['project-reference/PRAAMS Test Plan.docx','project-reference/PRAAMS Test Plan (2).docx','project-reference/Senior Doc.docx','project-reference/Requirement analysis and specification.pdf','PRAAMS_IMPLEMENTATION_SOURCE_PACK.md','PRAAMS_CODEBASE_HANDOVER.md']:
 p=repo/name;refs[name]={'exists':p.exists(),'sha256':sha(p) if p.exists() else None}
for p in (repo/'project-reference').rglob('*guideline*.pdf'):refs[str(p.relative_to(repo))]={'exists':True,'sha256':sha(p)}
data={'timestamp_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'repository':str(repo),'branch':git('branch','--show-current'),'commit':git('rev-parse','HEAD'),'same_as_earlier_audit':git('rev-parse','HEAD')=='72ac881b8783d63c363e7b9d673fd8b2e25765f6','worktree_status':git('status','--short'),'installed_packages':packages,'references':refs,'app_url_planned':'http://127.0.0.1:3300','environment_file_sha256_before_app_tests':sha(repo/'.env.local'),'advisor_baseline_approval':'UNVERIFIED','uat':'PENDING HUMAN PARTICIPATION'}
(root/'evidence/LOG-017-run-metadata.json').write_text(json.dumps(data,indent=2));print('Recorded branch, commit, actual installed package versions and reference hashes.')
# Read the exact Word plan's non-functional and strategy text without changing it.
ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
with zipfile.ZipFile(repo/'project-reference/PRAAMS Test Plan.docx') as z:
 tree=ET.fromstring(z.read('word/document.xml'))
 paragraphs=[''.join(t.text or '' for t in p.findall('.//w:t',ns)) for p in tree.findall('.//w:p',ns)]
(root/'evidence/plan-strategy-text.json').write_text(json.dumps([x for x in paragraphs if x.strip()],ensure_ascii=False,indent=2),encoding='utf-8')
