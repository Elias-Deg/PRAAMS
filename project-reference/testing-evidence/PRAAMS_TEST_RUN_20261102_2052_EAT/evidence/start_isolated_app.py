from pathlib import Path
import subprocess,os,json
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent
gate=json.loads((root/'evidence/isolation-verification.json').read_text())
assert gate.get('verified') is True
secrets={}
for line in (root/'secrets/.env.testing').read_text().splitlines():
 if line and not line.startswith('#'):
  k,v=line.split('=',1);secrets[k]=v
assert secrets['PRAAMS_TEST_SUPABASE_URL']=='http://127.0.0.1:55421'
env=os.environ.copy()
for k in list(env):
 if 'SUPABASE' in k:del env[k]
env.update({'NEXT_PUBLIC_SUPABASE_URL':secrets['PRAAMS_TEST_SUPABASE_URL'],'NEXT_PUBLIC_SUPABASE_ANON_KEY':secrets['PRAAMS_TEST_SUPABASE_ANON_KEY'],'SUPABASE_SERVICE_ROLE_KEY':secrets['PRAAMS_TEST_SUPABASE_SERVICE_ROLE_KEY'],'NEXT_TELEMETRY_DISABLED':'1'})
node=r'C:\Users\imkin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'
nextjs=root/'isolated-app/node_modules/next/dist/bin/next'
log=(root/'secrets/app-runtime.raw.log').open('w')
build=root/'evidence/LOG-018-build.json';mode='start' if build.exists() and json.loads(build.read_text())['exit_code']==0 else 'dev'
child=subprocess.Popen([node,str(nextjs),mode,'--hostname','127.0.0.1','--port','3300'],cwd=root/'isolated-app',env=env,stdout=log,stderr=subprocess.STDOUT,creationflags=subprocess.CREATE_NO_WINDOW)
metadata={'pid':child.pid,'timestamp_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'url':'http://127.0.0.1:3300','supabase_url':secrets['PRAAMS_TEST_SUPABASE_URL'],'cloud_env_copied':False,'source_copy':'isolated-app','mode':'production' if mode=='start' else 'development; cold compile timings must be separated from warm retrieval'}
(root/'evidence/LOG-015-app-start.json').write_text(json.dumps(metadata,indent=2))
print(json.dumps(metadata,indent=2))
