from pathlib import Path
root=Path(__file__).resolve().parent;source=(root/'browser_cases.cjs').read_text();prelude=source[:source.index('async function main(){')]
main=r'''async function main(){
browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']});page=await newPage();await login('RECEPTIONIST');
const state=JSON.parse(fs.readFileSync(path.join(evidence,'browser-state.json'))),patientId=state.patientId,patientCode=state.patientCode;
await step('TC-07',5,async()=>{await go('/patients?q='+encodeURIComponent(patientCode));const t=performance.now();await page.locator(`a[href="/patients/${patientId}"]`).first().click();await page.getByText(patientCode,{exact:true}).first().waitFor({state:'visible',timeout:60000});const visible=(await text()).includes('PRAAMS TEST 2052 Registered');const ms=performance.now()-t;return{ok:visible&&ms<3000,actual:`Selected displayed-ID search result; waited until patient ID and full record were visible. Measured ${ms.toFixed(1)} ms on the local production build; one original-case trial, separate five-trial expanded-data timings also retained.`,retrieval_ms:ms,retest_reason:'Initial probe measured only click completion before detail rendering; its assertion failed while the page was loading. This recheck measures visible record completion.',defect:visible&&ms>=3000?'DEF-015':null}});
page=await newPage();await login('HEALTHCARE_PROFESSIONAL');
await step('TC-08',1,async()=>{await go('/patients/'+fixture.patients[0].id);await page.locator(`a[href="/patients/${fixture.patients[0].id}/records/new"]`).first().click();await page.locator('[name=diagnosis]').waitFor({state:'visible'});return{ok:await page.locator('[name=visitDate]').isVisible(),actual:'Selected Add medical entry link; after route loading, visit-date/diagnosis/notes form was visible. No additional entry was saved.',retest_reason:'Initial presentation assertion ran before route loading finished; subsequent original steps had saved and verified the medical entry.'}});
await browser.close();save();}
main().catch(e=>{console.error(clean(e.stack));save();process.exit(1)});
'''
(root/'browser_wait_rechecks.cjs').write_text(prelude+main,encoding='utf-8')
