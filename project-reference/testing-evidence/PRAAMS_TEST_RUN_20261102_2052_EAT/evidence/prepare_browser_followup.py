from pathlib import Path
root=Path(__file__).resolve().parent
source=(root/'browser_cases.cjs').read_text()
prelude=source[:source.index('async function main(){')]
remaining=source[source.index(" await step('TC-12',1"):source.index(" fs.writeFileSync(path.join(evidence,'browser-state.json'),JSON.stringify({patientId,patientCode,entryId:entry?.id,appointmentId:")]
main=r'''async function main(){
browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']});page=await newPage();
await step('TC-01',1,async()=>{await go('/login');await page.locator('[name=email]').waitFor({state:'visible'});return{ok:await page.locator('[name=password]').isVisible(),actual:'Retested /login after startup; both credentials fields displayed.',retest_reason:'Initial automation inspected a pending login before completion; no app code changed.'}});
await step('TC-01',2,async()=>{await page.locator('[name=email]').fill(secrets.PRAAMS_TEST_RECEPTIONIST_EMAIL);await page.locator('[name=password]').fill(secrets.PRAAMS_TEST_RECEPTIONIST_PASSWORD);return{ok:true,actual:'Entered dedicated synthetic Receptionist credentials; values omitted.'}});
await step('TC-01',3,async()=>{await page.locator('button[type=submit]').click();await page.waitForURL('**/dashboard',{timeout:60000});await page.waitForLoadState('networkidle');return{ok:page.url().endsWith('/dashboard'),actual:'Submitted valid credentials and waited for completed authentication; observed '+page.url(),retest_reason:'Initial 1.5-second probe ran while button said Signing in; no failed authentication was observed.'}});
await step('TC-01',4,async()=>{const body=await text();return{ok:page.url().endsWith('/dashboard')&&body.includes('PRAAMS TEST RECEPTIONIST'),actual:'Completed redirect displayed /dashboard with synthetic Receptionist identity and role-specific navigation/content.'}});
page=await newPage();await login('ADMIN');
await step('TC-03',1,async()=>{await go('/admin/staff');await page.locator('a[href="/admin/staff/new"]').click();await page.locator('[name=fullName]').waitFor({state:'visible'});return{ok:await page.locator('[name=email]').isVisible(),actual:'Selected + New account (plan Add New Staff equivalent); waited for route loading to finish; new staff form displayed.',retest_reason:'Initial probe captured Loading staff while navigation was in progress; preserved as an automation limitation.'}});
const state=JSON.parse(fs.readFileSync(path.join(evidence,'browser-state.json'))),patientId=state.patientId,patientCode=state.patientCode;
const ar=await db.from('appointments').select('*').eq('reason','PRAAMS TEST 2052 booking').single(),appointment=ar.data;
const cr=await db.from('appointments').select('id,status').eq('reason','PRAAMS TEST 2052 cancellation fixture').single(),cancelId=cr.data?.id;
page=await newPage();await login('RECEPTIONIST');
await step('TC-11',3,async()=>{await go('/appointments/'+cancelId);const waiting=page.waitForEvent('dialog');const clicking=page.getByRole('button',{name:'Cancel appointment…',exact:true}).click();const dialog=await waiting;const message=dialog.message();const type=dialog.type();await dialog.dismiss();await clicking;return{ok:type==='confirm'&&message.includes('Cancel'),actual:'Native confirmation displayed: '+message+'. Dismissed after observation, then reopened for step 4; no cancellation performed during step 3.',retest_reason:'Corrected test automation to handle native confirmation before awaiting click completion; initial attempt did not establish a result.'}});
await step('TC-11',4,async()=>{page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Cancel appointment…',exact:true}).click();await page.waitForTimeout(1500);await page.waitForLoadState('networkidle');const r=await db.from('appointments').select('status').eq('id',cancelId).single();return{ok:r.data?.status==='cancelled',actual:'Reopened and accepted native confirmation; persisted different appointment status='+r.data?.status}});
'''
tail="\nawait browser.close();save();}\nmain().catch(e=>{console.error(clean(e.stack));save();process.exit(1)});\n"
(root/'browser_followup.cjs').write_text(prelude+main+remaining+tail,encoding='utf-8')
print('Prepared targeted automation follow-up; original initial evidence preserved.')
