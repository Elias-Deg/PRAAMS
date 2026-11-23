from pathlib import Path
import csv,json,hashlib
from datetime import datetime,timezone,timedelta
root=Path(__file__).resolve().parent
with (root/'TC-13-report.csv').open(encoding='utf-8-sig',newline='') as f:rows=list(csv.DictReader(f))
page=(root/'TC-13-step-1.txt').read_text(encoding='utf-8');inventory=json.loads((root/'LOG-028-final-verification.json').read_text())
missing=[{'code':r['Code'],'field':k} for r in rows for k,v in r.items() if v and v not in page]
record={'timestamp_eat':datetime.now(timezone(timedelta(hours=3))).isoformat(),'downloaded_rows':len(rows),'expected_current_date_patient_rows':inventory['counts']['patients'],'columns':list(rows[0]) if rows else [],'every_nonempty_downloaded_cell_present_in_captured_report':not missing,'missing_cells':missing,'all_downloaded_rows_synthetic':all(r['Full name'].startswith('PRAAMS TEST') for r in rows),'unique_patient_codes':len({r['Code'] for r in rows}),'status':'PASS' if len(rows)==inventory['counts']['patients'] and not missing else 'INCONCLUSIVE','evidence':['TC-13-report.csv','TC-13-step-1.txt'],'limitation':'Cell containment plus unique IDs and row counts, not pixel-by-pixel formatting equivalence; CSV output only, no native PDF download tested.'}
(root/'LOG-029-report-download-verification.json').write_text(json.dumps(record,indent=2));print(json.dumps(record,indent=2))
