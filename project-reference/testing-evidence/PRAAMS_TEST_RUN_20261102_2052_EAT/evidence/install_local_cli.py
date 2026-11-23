import urllib.request,json,hashlib,tarfile,subprocess,time,concurrent.futures
from pathlib import Path
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent
tools=root/'tools';tools.mkdir(exist_ok=True)
def get(url):
 return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'PRAAMS-local-test-setup'}),timeout=90).read()
start=datetime.now(timezone(timedelta(hours=3))).isoformat()
print('Fetching official release metadata',flush=True)
release=json.loads(get('https://api.github.com/repos/supabase/cli/releases/latest'))
assets=release['assets'];asset=next(a for a in assets if a['name']==f"supabase_{release['tag_name'].lstrip('v')}_windows_amd64.tar.gz")
checksum=next(a for a in assets if 'checksums' in a['name'])
print('Fetching published checksums for '+release['tag_name'],flush=True)
checks=get(checksum['browser_download_url']).decode()
expected=next(line.split()[0] for line in checks.splitlines() if line.split()[-1].lstrip('*')==asset['name'])
print('Downloading '+asset['name']+' ('+str(asset['size'])+' bytes)',flush=True)
archive=tools/asset['name']
download_start=time.monotonic();size=0
parts=tools/'download-parts';parts.mkdir(exist_ok=True)
chunk_size=1024*1024
def download_part(i):
 begin=i*chunk_size;end=min(begin+chunk_size,asset['size'])-1;target=parts/str(i)
 for attempt in range(3):
  have=target.stat().st_size if target.exists() else 0
  if have==end-begin+1:return i
  assert have<end-begin+1,'Oversized partial download'
  tail=parts/(str(i)+'.tail')
  result=subprocess.run([r'C:\windows\system32\curl.exe','--location','--fail','--silent','--show-error','--connect-timeout','15','--max-time','90','--range',f'{begin+have}-{end}','--output',str(tail),'--write-out','%{http_code}',asset['browser_download_url']],capture_output=True,text=True,timeout=95)
  if result.stdout=='206' and tail.exists() and tail.stat().st_size<=end-begin-have+1:
   with target.open('ab') as out:out.write(tail.read_bytes())
  if target.exists() and target.stat().st_size==end-begin+1:return i
 raise RuntimeError(f'Range download failed after three bounded retries for part {i}: {result.stderr}')
 return i
count=(asset['size']+chunk_size-1)//chunk_size
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
 for n,_ in enumerate(pool.map(download_part,range(count)),1):
  if n%4==0 or n==count:print(f'Verified download parts {n}/{count}',flush=True)
with archive.open('wb') as output:
 for i in range(count):output.write((parts/str(i)).read_bytes())
data=archive.read_bytes();actual=hashlib.sha256(data).hexdigest()
assert actual==expected,'Release checksum mismatch'
archive=tools/asset['name'];archive.write_bytes(data)
with tarfile.open(archive) as tf:
 member=next(m for m in tf.getmembers() if Path(m.name).name=='supabase.exe')
 (tools/'supabase.exe').write_bytes(tf.extractfile(member).read())
version=subprocess.run([str(tools/'supabase.exe'),'--version'],capture_output=True,text=True,timeout=30)
log={'start_eat':start,'end_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'release':release['tag_name'],'url':asset['browser_download_url'],'archive_sha256':actual,'checksum_verified':True,'version':version.stdout.strip(),'exit_code':version.returncode,'authorization':'User explicitly approved local CLI and Docker image downloads; no cloud use.'}
(root/'evidence/LOG-009-cli-download.json').write_text(json.dumps(log,indent=2))
print(json.dumps(log,indent=2))
