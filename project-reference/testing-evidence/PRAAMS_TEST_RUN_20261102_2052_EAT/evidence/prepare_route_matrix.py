from pathlib import Path
root=Path(__file__).resolve().parent;source=(root/'browser_cases.cjs').read_text();prelude=source[:source.index('async function main(){')]
main=r'''async function main(){browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking']});const output={timestamp_utc:new Date().toISOString(),log:'LOG-032',environment:'ENV-02 backed by ENV-03',method:'Actual direct URL navigation in fresh role-specific browser sessions; no database mutations',rows:[]};
const routes=[['/admin/staff',['ADMIN']],['/admin/reports',['ADMIN']],['/patients/new',['ADMIN','RECEPTIONIST']],['/patients/'+fixture.patients[0].id+'/records/new',['HEALTHCARE_PROFESSIONAL']],['/appointments/new',['ADMIN','RECEPTIONIST']]];
for(const role of ['ADMIN','RECEPTIONIST','HEALTHCARE_PROFESSIONAL']){page=await newPage();await login(role);for(const[route,allowed]of routes){await go(route);const expected=allowed.includes(role),accessible=new URL(page.url()).pathname===route;output.rows.push({role,requested_path:route,expected_allowed:expected,final_url:page.url(),status:accessible===expected?'PASS':'FAIL',timestamp_utc:new Date().toISOString()});fs.writeFileSync(path.join(evidence,'LOG-032-role-route-matrix.json'),JSON.stringify(output,null,2))}}
await browser.close();console.log('Completed 15 real role/route navigation probes.');}
main().catch(e=>{console.error(clean(e.message));process.exit(1)});
'''
(root/'role_route_matrix.cjs').write_text(prelude+main,encoding='utf-8')
