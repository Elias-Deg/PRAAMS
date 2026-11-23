from pathlib import Path
import shutil,json,hashlib,subprocess,os
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent;repo=Path(r'C:\Users\imkin\Desktop\PRAAMS')
app=root/'isolated-app';app.mkdir(exist_ok=True)
copied={}
for folder in ['app','components','lib','types','public']:
 for source in (repo/folder).rglob('*'):
  if source.is_file():
   rel=source.relative_to(repo);target=app/rel;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source,target);copied[str(rel)]=hashlib.sha256(source.read_bytes()).hexdigest()
for name in ['package.json','package-lock.json','tsconfig.json','next.config.ts','next-env.d.ts','postcss.config.mjs','eslint.config.mjs','proxy.ts']:
 source=repo/name
 if source.exists():shutil.copyfile(source,app/name);copied[name]=hashlib.sha256(source.read_bytes()).hexdigest()
(root/'.gitignore').write_text('tools/\nisolated-app/\nlocal-supabase/\nsecrets/\nevidence/npm-cache/\n*.zip\n',encoding='utf-8')
(root/'secrets').mkdir(exist_ok=True)
(root/'secrets/.gitignore').write_text('*\n!.gitignore\n')
metadata={'timestamp_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'source':str(repo),'app_copy':str(app),'source_file_hashes':copied,'original_env_files_copied':False,'original_seed_executed':False,'local_project_id':'praams-test-20261102-2052','migrations':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in (repo/'supabase/migrations').glob('*.sql')}}
(root/'evidence/LOG-010-isolated-copy.json').write_text(json.dumps(metadata,indent=2))
print('Isolated app copy prepared; no environment files or original seed copied.')
