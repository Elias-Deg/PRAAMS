from pathlib import Path
import json,csv,hashlib,zipfile,sys
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent.parent;ev=root/'evidence'
baseline=json.loads((ev/'plan_baseline.json').read_text());manifest=json.loads((root/'PRAAMS_TEST_RUN_MANIFEST.json').read_text())
with (root/'PRAAMS_TC_STEP_RESULTS.csv').open(encoding='utf-8-sig',newline='') as f:rows=list(csv.DictReader(f))
with (root/'PRAAMS_TC_SUMMARY.csv').open(encoding='utf-8-sig',newline='') as f:summaries=list(csv.DictReader(f))
assert len(rows)==51 and len(summaries)==15
original={(c['id'],s['number']):s for c in baseline['cases'] for s in c['steps']};seen=set()
for r in rows:
 key=(r['Test Case ID'],r['UC Step Number']);assert key not in seen;seen.add(key);s=original[key];assert r['Original Step Description']==s['description'] and r['Original Expected Result']==s['expected']
 for reference in r['Evidence File Path'].split('; '):assert (root/reference).is_file(),reference
 if r['Successful/Failed'] in ['PASS','FAIL']:assert r['Execution Date/Time (EAT)'].endswith('+03:00') and r['Log Number']!='—'
for file in manifest['files']:
 p=root/file['path'];assert p.is_file();assert hashlib.sha256(p.read_bytes()).hexdigest()==file['sha256']
assert manifest['source_changes']['changed_or_missing']==[] and manifest['original_environment_unchanged'] is True
with zipfile.ZipFile(root/'PRAAMS_TEST_RESULTS_FOR_CHATGPT.zip') as z:
 assert z.testzip() is None;assert 'PRAAMS_TEST_EXECUTION_REPORT.md' in z.namelist()
 assert not any(x.startswith(('secrets/','tools/','isolated-app/','local-supabase/')) for x in z.namelist())
 for item in manifest['files']:assert hashlib.sha256(z.read(item['path'])).hexdigest()==item['sha256']
secrets=dict(line.split('=',1) for line in (root/'secrets/.env.testing').read_text().splitlines() if line and not line.startswith('#'))
values=[v.encode() for k,v in secrets.items() if ('KEY' in k or 'PASSWORD' in k) and len(v)>=8]
with zipfile.ZipFile(root/'PRAAMS_TEST_RESULTS_FOR_CHATGPT.zip') as z:
 for name in z.namelist():assert not any(v in z.read(name) for v in values),'Secret value found in '+name
report={'timestamp_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'original_case_summaries':len(summaries),'original_step_rows':len(rows),'exact_original_step_and_expected_text':True,'unique_step_keys':True,'all_row_artifacts_resolve':True,'all_manifest_hashes_match':True,'zip_crc_and_content_hashes_match':True,'secret_value_scan_passed':True,'source_documents_and_existing_env_unchanged':True,'real_idle_steps_completed':len(json.loads((ev/'idle-results.json').read_text()).get('results',[]))==2}
if '--check-only' not in sys.argv:(ev/'LOG-031-package-validation.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
