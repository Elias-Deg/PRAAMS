from pathlib import Path
root=Path(__file__).resolve().parent;source=(root/'performance_and_recovery.cjs').read_text();prelude=source[:source.index('async function main(){')]
prelude=prelude.replace("log={log:'LOG-026'","log={log:'LOG-027'").replace("'LOG-026-performance-recovery.json'","'LOG-027-performance-recovery-recheck.json'")
body=source[source.index(" const b=await chromium.launch"):source.index("main().catch")]
body=body.replace(".locator('form button[type=submit]').click()",".locator('form button[type=submit]').last().click()")
body=body.replace("const routes=[", "const routes=[")
main="async function main(){log.dataset_counts=await counts();log.workload='Sequential quiet recheck after other workflow browser completed; no additional dataset inserted';const patient=await db.from('patients').select('id').eq('full_name','PRAAMS TEST 2052 PERF 150').single();const ids=[];ids[150]=patient.data.id;\n"
tail="main().catch(e=>{log.harness_error=e.name+': '+e.message.split('\\n')[0];save();console.error(log.harness_error);process.exit(1)});\n"
(root/'performance_followup.cjs').write_text(prelude+main+body+tail,encoding='utf-8')
