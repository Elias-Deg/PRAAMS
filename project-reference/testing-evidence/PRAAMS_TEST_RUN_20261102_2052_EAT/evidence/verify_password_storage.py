from pathlib import Path
import subprocess,json
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent;gate=json.loads((root/'isolation-verification.json').read_text());assert gate['verified'] and gate['loopback_ports_verified'] and gate['project_id']=='praams-test-20261102-2052'
sql="select json_build_object('users',count(*),'bcrypt_structured_password_hashes',count(*) filter (where left(encrypted_password,4) in (chr(36)||'2a'||chr(36),chr(36)||'2b'||chr(36),chr(36)||'2y'||chr(36))),'empty_password_fields',count(*) filter (where encrypted_password is null or encrypted_password='')) from auth.users;"
cmd=[r'C:\Users\imkin\AppData\Local\Programs\DockerDesktop\resources\bin\docker.exe','--context','desktop-linux','exec','supabase_db_praams-test-20261102-2052','psql','-U','postgres','-d','postgres','-tA','-c',sql]
r=subprocess.run(cmd,capture_output=True,text=True,timeout=30);assert r.returncode==0,r.stderr
result={'timestamp_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'method':'Local read-only aggregate over auth.users; no hashes or plaintext password values returned','environment':'ENV-03','query':sql,'exit_code':r.returncode,'observed':json.loads(r.stdout),'limitation':'Confirms stored hash structure for these synthetic users only; does not establish at-rest encryption or absence of plaintext from every logging path.'}
(root/'LOG-030-password-storage.json').write_text(json.dumps(result,indent=2));print(json.dumps(result['observed']))
