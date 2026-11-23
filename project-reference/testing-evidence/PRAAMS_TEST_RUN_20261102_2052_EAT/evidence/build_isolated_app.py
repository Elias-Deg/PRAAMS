from pathlib import Path
import os,subprocess,json,re
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent;assert json.loads((root/'evidence/isolation-verification.json').read_text())['verified']
secret=dict(line.split('=',1) for line in (root/'secrets/.env.testing').read_text().splitlines() if line and not line.startswith('#'))
assert secret['PRAAMS_TEST_SUPABASE_URL']=='http://127.0.0.1:55421'
env=os.environ.copy()
for k in list(env):
 if 'SUPABASE' in k:del env[k]
env.update({'NEXT_PUBLIC_SUPABASE_URL':secret['PRAAMS_TEST_SUPABASE_URL'],'NEXT_PUBLIC_SUPABASE_ANON_KEY':secret['PRAAMS_TEST_SUPABASE_ANON_KEY'],'SUPABASE_SERVICE_ROLE_KEY':secret['PRAAMS_TEST_SUPABASE_SERVICE_ROLE_KEY'],'NEXT_TELEMETRY_DISABLED':'1'})
node=r'C:\Users\imkin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe';npm=r'C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js'
def now():return datetime.now(timezone(timedelta(hours=3))).isoformat()
start=now()
try:r=subprocess.run([node,npm,'run','build'],cwd=root/'isolated-app',env=env,capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=420);code=r.returncode;output=r.stdout+'\n'+r.stderr
except subprocess.TimeoutExpired:code=None;output='Build exceeded seven minutes; no build PASS claimed.'
for k,v in secret.items():
 if 'KEY' in k or 'PASSWORD' in k:output=output.replace(v,'[REDACTED]')
output=re.sub(r'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+','[REDACTED JWT]',output)
record={'start_eat':start,'end_eat':now(),'command':[node,npm,'run','build'],'cwd':str(root/'isolated-app'),'database_target':secret['PRAAMS_TEST_SUPABASE_URL'],'exit_code':code,'output':output}
(root/'evidence/LOG-018-build.json').write_text(json.dumps(record,indent=2));print('Isolated app build exit '+str(code));print(output[-3500:].encode('ascii','backslashreplace').decode())
