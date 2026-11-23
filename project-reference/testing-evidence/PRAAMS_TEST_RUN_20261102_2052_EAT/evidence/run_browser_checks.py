from pathlib import Path
import subprocess,json,os
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent
node=r'C:\Users\imkin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'
def now():return datetime.now(timezone(timedelta(hours=3))).isoformat()
for log,name in [('LOG-020','browser_cases.cjs'),('LOG-022','rls_checks.cjs'),('LOG-026','performance_and_recovery.cjs')]:
 start=now()
 try:r=subprocess.run([node,str(root/name)],cwd=root,env=os.environ.copy(),capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=900);code=r.returncode;stdout=r.stdout;stderr=r.stderr
 except subprocess.TimeoutExpired as e:code=None;stdout=(e.stdout or b'').decode(errors='replace') if isinstance(e.stdout,bytes) else e.stdout or '';stderr='Testing-only script exceeded fifteen-minute execution bound'
 record={'log':log,'command':[node,str(root/name)],'start_eat':start,'end_eat':now(),'exit_code':code,'stdout':stdout,'stderr':stderr}
 (root/(log+'-runner.json')).write_text(json.dumps(record,indent=2));print(name+' exit '+str(code),flush=True);print(stdout.encode('ascii','backslashreplace').decode(),flush=True);print(stderr.encode('ascii','backslashreplace').decode(),flush=True)
