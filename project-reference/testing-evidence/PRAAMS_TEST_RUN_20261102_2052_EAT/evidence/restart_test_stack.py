from pathlib import Path
import subprocess,os,json,re
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent;work=root/'local-supabase';cli=str(root/'tools/supabase.exe')
assert 'project_id = "praams-test-20261102-2052"' in (work/'supabase/config.toml').read_text()
env=os.environ.copy();env['DOCKER_HOST']='npipe:////./pipe/dockerDesktopLinuxEngine';env['PATH']=r'C:\Users\imkin\AppData\Local\Programs\DockerDesktop\resources\bin'+os.pathsep+env.get('PATH','')
for k in list(env):
 if 'SUPABASE' in k:del env[k]
commands=[[cli,'stop','--workdir',str(work)],[cli,'start','--workdir',str(work),'--network-id','praams-test-20261102-2052-net','--exclude','realtime,storage-api,imgproxy,mailpit,postgres-meta,studio,edge-runtime,logflare,vector,supavisor']]
records=[]
for i,cmd in enumerate(commands):
 start=datetime.now(timezone(timedelta(hours=3))).isoformat();r=subprocess.run(cmd,env=env,cwd=work,capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=300)
 (root/f'secrets/restart-{i}.raw.log').write_text(r.stdout+'\n'+r.stderr)
 records.append({'command':cmd,'start_eat':start,'end_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'exit_code':r.returncode,'reason':'Regenerate CLI-managed gateway certificate/configuration files lost during initial container recreation. Existing new-test database volume retained.'});print('Test-only restart phase '+str(i)+' exit '+str(r.returncode),flush=True)
 if r.returncode:raise SystemExit(1)
(root/'evidence/LOG-024-test-stack-restart.json').write_text(json.dumps(records,indent=2))
