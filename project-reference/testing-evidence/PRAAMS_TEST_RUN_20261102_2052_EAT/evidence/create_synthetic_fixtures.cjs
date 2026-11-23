const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');
const {createClient}=require(path.join(root,'isolated-app/node_modules/@supabase/supabase-js'));
async function main(){
 const gate=JSON.parse(fs.readFileSync(path.join(__dirname,'isolation-verification.json'),'utf8'));
 if(gate.verified!==true||gate.project_id!=='praams-test-20261102-2052')throw Error('Isolation gate not verified');
 const status=JSON.parse(fs.readFileSync(path.join(root,'secrets/local-status.json'),'utf8').replace(/^\uFEFF/,''));
 const url=status.API_URL||status.api_url;
 if(url!=='http://127.0.0.1:55421')throw Error('Target must equal approved loopback URL');
 const anon=status.ANON_KEY||status.anon_key,service=status.SERVICE_ROLE_KEY||status.service_role_key;
 if(!anon||!service)throw Error('Missing local credentials');
 const db=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const secret={PRAAMS_TEST_SUPABASE_URL:url,PRAAMS_TEST_SUPABASE_ANON_KEY:anon,PRAAMS_TEST_SUPABASE_SERVICE_ROLE_KEY:service};
 const ids={};
 for(const [short,role]of [['ADMIN','administrator'],['RECEPTIONIST','receptionist'],['HEALTHCARE_PROFESSIONAL','healthcare_professional']]){
  const email=`praams-test-20261102-2052-${short.toLowerCase()}@example.invalid`;
  const password='T!9'+crypto.randomBytes(24).toString('base64url');
  const {data,error}=await db.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:`PRAAMS TEST ${short}`,role}});
  if(error)throw Error('Synthetic account creation failed: '+error.code);
  ids[role]=data.user.id;secret[`PRAAMS_TEST_${short}_EMAIL`]=email;secret[`PRAAMS_TEST_${short}_PASSWORD`]=password;
 }
 secret.PRAAMS_TEST_EXTRA_STAFF_PASSWORD='T!9'+crypto.randomBytes(24).toString('base64url');
 fs.writeFileSync(path.join(root,'secrets/.env.testing'),Object.entries(secret).map(([k,v])=>`${k}=${v}`).join('\n')+'\n',{mode:0o600});
 const patients=[1,2,3].map(n=>({full_name:`PRAAMS TEST 2052 Fixture ${n}`,date_of_birth:'2000-01-01',gender:'other',phone:`+25190000205${n}`,address:'Synthetic testing address',registered_by:ids.receptionist}));
 const {data:people,error:pe}=await db.from('patients').insert(patients).select('id,patient_code,full_name,phone');if(pe)throw Error('Synthetic patient insert failed: '+pe.code);
 const {error:me}=await db.from('medical_records').insert([1,2].map(n=>({patient_id:people[0].id,author_id:ids.healthcare_professional,visit_date:`2026-10-0${n}T09:00:00+03:00`,diagnosis:`PRAAMS TEST baseline ${n}`,notes:'Synthetic history entry'})));if(me)throw Error('History fixture failed: '+me.code);
 const log={timestamp_utc:new Date().toISOString(),project_id:gate.project_id,url,synthetic_only:true,roles:ids,patients:people,fixture_counts_created:{staff_accounts:3,patients:3,medical_records:2,appointments:0},secret_file:'secrets/.env.testing (gitignored; excluded from package)',secret_variable_names:Object.keys(secret),original_seed_executed:false};
 fs.writeFileSync(path.join(__dirname,'LOG-014-synthetic-fixtures.json'),JSON.stringify(log,null,2));console.log('Created 3 dedicated synthetic role accounts, 3 synthetic patients and 2 medical entries. Credentials were stored privately; no values printed.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
