const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repo = process.env.PRAAMS_SOURCE_ROOT || 'C:/Users/imkin/Desktop/PRAAMS';
const ts = require(path.join(repo, 'node_modules/typescript'));
const zod = require(path.join(repo, 'node_modules/zod'));
const results = [];
const cache = new Map();
const trace = [];
const id = '11111111-1111-4111-8111-111111111111';
function redirect(url) { const e = new Error('mock redirect'); e.url = url; throw e; }
function fakeDb() {
  return { from(table) {
    if (table !== 'patients') throw Error('unapproved mock table');
    let inserted = false;
    const q = { select() { return q; }, ilike() { return q; }, eq() { return q; },
      insert() { inserted = true; trace.push('insert'); return q; },
      limit() { trace.push('duplicate-query'); return Promise.resolve({data:[{id}]}); },
      single() { assert.equal(inserted,true); return Promise.resolve({data:{id},error:null}); }
    }; return q;
  }};
}
function load(rel) {
  if (cache.has(rel)) return cache.get(rel);
  const mod = {exports:{}};
  const imports = name => {
    if (name === 'zod') return zod;
    if (name === '@/lib/constants') return load('lib/constants.ts');
    if (name === '@/lib/validation/patient') return load('lib/validation/patient.ts');
    if (name === '@/lib/auth/session') return {requirePermission:async () => ({id,role:'receptionist',status:'active'})};
    if (name === '@/lib/audit') return {writeAuditLog:async () => trace.push('audit')};
    if (name === '@/lib/supabase/server') return {createSupabaseServerClient:async () => fakeDb()};
    if (name === 'next/navigation') return {redirect};
    if (name === 'next/cache') return {revalidatePath:() => trace.push('revalidate')};
    throw Error('Import blocked: '+name);
  };
  const code = ts.transpileModule(fs.readFileSync(path.join(repo,rel),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
  vm.runInNewContext(code,{module:mod,exports:mod.exports,require:imports,Date,Intl,Set,Map},{filename:rel});
  cache.set(rel,mod.exports);return mod.exports;
}
const constants=load('lib/constants.ts');
const appt=load('lib/validation/appointments.ts');
const patient=load('lib/validation/patient.ts');
const staff=load('lib/validation/staff.ts');
const reports=load('lib/reports/data.ts');
const time=load('lib/time.ts');
const actions=load('lib/actions/patients.ts');
function check(name,requirement,expected,fn,defect=null) {
  test(name, async () => {
    const start=new Date().toISOString(); let actual;
    try { actual=await fn(); } catch(e) { actual='unexpected exception: '+e.name; }
    const pass=actual===expected;
    results.push({id:'UNIT-'+String(results.length+1).padStart(3,'0'),name,requirement,expected,actual,status:pass?'PASS':'FAIL',defect:pass?null:defect,start_utc:start,end_utc:new Date().toISOString(),method:'node:test; isolated source modules; in-memory adapters, no network'});
    assert.equal(actual,expected,name);
  });
}
process.on('exit',()=>fs.writeFileSync(path.join(__dirname,'unit-results.json'),JSON.stringify(results,null,2)));
const booking={patientId:id,staffId:id,dateTime:'2099-01-05T09:00:00+03:00',reason:''};
const demo={fullName:'PRAAMS synthetic fixture',dateOfBirth:'2000-01-01',gender:'other',phone:''};
check('weekday produces sixteen slots','FR-14',16,()=>constants.generateDaySlots('2099-01-05').length);
check('Sunday produces no slots','FR-14',0,()=>constants.generateDaySlots('2099-01-04').length);
check('first start is 09:00 EAT','FR-14',true,()=>constants.generateDaySlots('2099-01-05')[0].endsWith('T09:00:00+03:00'));
check('last start is 16:30 EAT','FR-14',true,()=>constants.generateDaySlots('2099-01-05').at(-1).endsWith('T16:30:00+03:00'));
check('slot starts are thirty minutes apart','FR-14',true,()=>{const a=constants.generateDaySlots('2099-01-05');return a.slice(1).every((x,i)=>Date.parse(x)-Date.parse(a[i])===1800000);});
check('EAT date key crosses UTC midnight','FR-17',true,()=>time.addisDateKey('2030-01-01T22:00:00Z')==='2030-01-02');
check('valid generated booking passes schema','FR-13',true,()=>appt.ScheduleSchema.safeParse(booking).success);
check('invalid UUID rejected','FR-13',false,()=>appt.ScheduleSchema.safeParse({...booking,patientId:'invalid'}).success);
check('invalid timestamp rejected','FR-13',false,()=>appt.ScheduleSchema.safeParse({...booking,dateTime:'invalid'}).success);
check('write schema rejects Sunday off-hours unaligned start','FR-13/15',false,()=>appt.ScheduleSchema.safeParse({...booking,dateTime:'2099-01-04T03:07:00+03:00'}).success,'DEF-001');
check('write schema rejects timestamp thirty seconds in past','FR-13',false,()=>appt.ScheduleSchema.safeParse({...booking,dateTime:new Date(Date.now()-30000).toISOString()}).success,'DEF-002');
check('valid report range accepted','FR-18',true,()=>reports.validRange('2030-01-01','2030-01-02'));
check('reversed report range rejected','FR-18',false,()=>reports.validRange('2030-01-02','2030-01-01'));
check('impossible calendar range rejected','FR-18',false,()=>reports.validRange('2030-02-30','2030-02-31'),'DEF-003');
check('CSV quotes comma-containing cells','FR-19',true,()=>reports.toCsv(['x'],[['a,b']]).endsWith('"a,b"'));
check('CSV doubles embedded quotes','FR-19',true,()=>reports.toCsv(['x'],[['a"b']]).endsWith('"a""b"'));
check('CSV quotes line-feed cells','FR-19',true,()=>reports.toCsv(['x'],[['a\nb']]).endsWith('"a\nb"'));
check('CSV protects formula-leading cell','FR-19',true,()=>reports.toCsv(['x'],[['=1+1']]).split('\r\n')[1] !== '=1+1','DEF-004');
check('CSV quotes carriage-return-only cells','FR-19',true,()=>reports.toCsv(['x'],[['a\rb']]).endsWith('"a\rb"'),'DEF-005');
check('valid required demographics accepted','FR-06',true,()=>patient.PatientFieldsSchema.safeParse(demo).success);
check('future DOB rejected','FR-06',false,()=>patient.PatientFieldsSchema.safeParse({...demo,dateOfBirth:'2099-01-01'}).success);
check('invalid gender rejected','FR-06',false,()=>patient.PatientFieldsSchema.safeParse({...demo,gender:'invalid'}).success);
check('punctuation-only phone rejected','FR-06',false,()=>patient.PatientFieldsSchema.safeParse({...demo,phone:'-------'}).success,'DEF-006');
check('short diagnosis rejected','FR-10',false,()=>patient.MedicalRecordSchema.safeParse({visitDate:'2000-01-01T09:00:00+03:00',diagnosis:'ab',notes:''}).success);
check('oversized notes rejected','FR-10',false,()=>patient.MedicalRecordSchema.safeParse({visitDate:'2000-01-01T09:00:00+03:00',diagnosis:'Synthetic',notes:'x'.repeat(2001)}).success);
check('trimmed password still satisfies minimum','NFR-03',false,()=>staff.StaffCreateSchema.safeParse({fullName:'PRAAMS synthetic fixture',email:'fixture@example.invalid',role:'receptionist',password:String.fromCharCode(97,49,33)+' '.repeat(5)}).success,'DEF-007');
check('duplicate decision pauses before insert for review','FR-07/TC-05 supplemental',false,async()=>{trace.length=0;const f=new FormData();for(const[k,v]of Object.entries(demo))f.set(k,v);try{await actions.createPatient({status:'idle'},f);}catch(e){if(!e.url)throw e;}return trace.includes('insert');},'DEF-008');
check('duplicate scan precedes insertion and audit follows insert','FR-07/NFR-10 supplemental',true,()=>trace.indexOf('duplicate-query')<trace.indexOf('insert')&&trace.indexOf('audit')>trace.indexOf('insert'));
