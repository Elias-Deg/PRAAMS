from pathlib import Path
import os,re,json,subprocess,shutil,hashlib,time
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent;work=root/'local-supabase';repo=Path(r'C:\Users\imkin\Desktop\PRAAMS');project='praams-test-20261102-2052';network=project+'-net'
docker=r'C:\Users\imkin\AppData\Local\Programs\DockerDesktop\resources\bin\docker.exe';cli=str(root/'tools/supabase.exe')
env=os.environ.copy()
for k in list(env):
 if 'SUPABASE' in k:del env[k]
env['DOCKER_HOST']='npipe:////./pipe/dockerDesktopLinuxEngine';env['PATH']=str(Path(docker).parent)+os.pathsep+env.get('PATH','');env['SUPABASE_TELEMETRY_DISABLED']='1'
def now():return datetime.now(timezone(timedelta(hours=3))).isoformat()
def run(cmd,timeout=60):return subprocess.run(cmd,env=env,cwd=work,capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=timeout)
config=work/'supabase/config.toml';text=config.read_text();assert not (work/'supabase/.temp/project-ref').exists()
text=re.sub(r'^project_id = .*$',f'project_id = "{project}"',text,flags=re.M)
def setvalue(section,key,value):
 global text
 pattern=r'(?ms)(^\['+re.escape(section)+r'\]\n)(.*?)(?=^\[|\Z)'
 def change(m):return m.group(1)+re.sub(r'^'+re.escape(key)+r' = .*$',key+' = '+value,m.group(2),flags=re.M)
 text=re.sub(pattern,change,text)
for section,key,value in [('api','port','55421'),('db','port','55422'),('db','shadow_port','55420'),('db.seed','enabled','false'),('db.seed','sql_paths','[]'),('studio','enabled','false'),('local_smtp','enabled','false'),('realtime','enabled','false'),('storage','enabled','false'),('edge_runtime','enabled','false'),('analytics','enabled','false'),('auth','site_url','"http://127.0.0.1:3300"'),('auth','additional_redirect_urls','["http://127.0.0.1:3300"]')]:setvalue(section,key,value)
config.write_text(text)
target=work/'supabase/migrations';target.mkdir(exist_ok=True)
for source in (repo/'supabase/migrations').glob('*.sql'):shutil.copyfile(source,target/source.name)
assert 'project_id = "'+project+'"' in text and '[db.seed]\n' in text
existing=run([docker,'--context','desktop-linux','ps','-a','--filter','name='+project,'--format','{{.Names}}'])
assert existing.returncode==0 and not existing.stdout.strip(),'Unique project name already exists; refusing reuse'
created=run([docker,'--context','desktop-linux','network','create','--driver','bridge','--opt','com.docker.network.bridge.host_binding_ipv4=127.0.0.1',network]);assert created.returncode==0,created.stderr
preflight={'timestamp_eat':now(),'project_id':project,'workdir':str(work),'docker_context':'desktop-linux','docker_endpoint':'local Windows named pipe','network':network,'new_unlinked_project':True,'remote_project_ref_present':False,'original_env_copied':False,'original_seed_enabled':False,'config_sha256':hashlib.sha256(config.read_bytes()).hexdigest(),'migration_hashes':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in target.glob('*.sql')}}
(root/'evidence/LOG-013-local-preflight.json').write_text(json.dumps(preflight,indent=2));print('Verified unlinked local project preflight; starting core local services and applying copied migrations.',flush=True)
cmd=[cli,'start','--workdir',str(work),'--network-id',network,'--exclude','realtime,storage-api,imgproxy,mailpit,postgres-meta,studio,edge-runtime,logflare,vector,supavisor']
start=now()
try:result=run(cmd,timeout=1200);code=result.returncode;out=result.stdout;err=result.stderr
except subprocess.TimeoutExpired as e:code=None;out=(e.stdout or b'').decode(errors='replace') if isinstance(e.stdout,bytes) else (e.stdout or '');err='Local startup exceeded 20 minutes'
(root/'secrets/stack-start.raw.log').write_text(out+'\n'+err)
def sanitize(s):
 s=re.sub(r'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+','[REDACTED JWT]',s)
 s=re.sub(r'(postgres(?:ql)?://)[^\s]+',r'\1[REDACTED LOCAL CONNECTION]',s)
 s=re.sub(r'sb_(?:secret|publishable)_[A-Za-z0-9_-]+','[REDACTED KEY]',s)
 return '\n'.join('[REDACTED CREDENTIAL LINE]' if re.search(r'(?i)secret|password|anon.key|service.role|publishable.key',line) else line for line in s.splitlines())
log={'start_eat':start,'end_eat':now(),'command':cmd,'exit_code':code,'stdout':sanitize(out),'stderr':sanitize(err)}
(root/'evidence/LOG-016-stack-start.json').write_text(json.dumps(log,indent=2));print('Local stack startup exit '+str(code),flush=True)
if code!=0:print(sanitize(err)[-2500:]);raise SystemExit(1)
status=run([cli,'status','--workdir',str(work),'-o','json']);assert status.returncode==0,'Local status failed'
data=json.loads(status.stdout);(root/'secrets/local-status.json').write_text(json.dumps(data,indent=2));assert (data.get('API_URL') or data.get('api_url'))=='http://127.0.0.1:55421','Unexpected local API URL'
container='supabase_db_'+project
inspection=run([docker,'--context','desktop-linux','inspect','--format','{{json .NetworkSettings.Ports}}',container]);assert inspection.returncode==0
sql="select json_build_object('database',current_database(),'patients',(select count(*) from public.patients),'profiles',(select count(*) from public.profiles),'auth_users',(select count(*) from auth.users),'medical_records',(select count(*) from public.medical_records),'appointments',(select count(*) from public.appointments),'rls_tables',(select count(*) from pg_class where relname in ('profiles','patients','medical_records','appointments','audit_logs','role_permissions','login_throttle') and relrowsecurity),'migration_versions',(select json_agg(version order by version) from supabase_migrations.schema_migrations));"
schema=run([docker,'--context','desktop-linux','exec',container,'psql','-U','postgres','-d','postgres','-tA','-c',sql]);assert schema.returncode==0,schema.stderr
counts=json.loads(schema.stdout);assert counts['auth_users']==0 and counts['patients']==0 and counts['profiles']==0 and counts['rls_tables']==7 and len(counts['migration_versions'])==5
gate={'verified':True,'timestamp_eat':now(),'project_id':project,'api_url':'http://127.0.0.1:55421','database_container':container,'database_host_ports':json.loads(inspection.stdout),'schema_and_empty_database':counts,'remote_project_used':False,'network':network,'keys_saved_privately':True}
(root/'evidence/isolation-verification.json').write_text(json.dumps(gate,indent=2));print('Isolation verified: new empty local database, five migrations, seven RLS-enabled tables. No cloud project contacted.')
