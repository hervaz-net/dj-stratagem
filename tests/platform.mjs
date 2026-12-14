// Run with node tests/platform.mjs. Temporary D1, no external requests.
import {Miniflare} from 'miniflare'
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {growth} from '../app/api/growth/core.ts'
import {handle} from '../app/api/network/core.ts'
import {matchReasons,summary,listings,profileText} from '../src/growth.ts'
const sim=new Miniflare({modules:true,script:'export default {fetch(){return new Response()}}',d1Databases:['DB'],cf:false})
try {
  const db=await sim.getD1Database('DB')
  for(const f of readdirSync('drizzle').sort().filter(f=>f.endsWith('.sql'))){
    for(const sql of readFileSync('drizzle/'+f,'utf8').split('--> statement-breakpoint')){
      if(sql.trim())await db.prepare(sql.trim()).run()
    }
  }
  const api=async(user,body,status=200)=>{
    const req=new Request('https://example.test/api/growth',body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:{})
    const res=await growth(req,user,db)
    const result=await res.json()
    assert.equal(res.status,status,JSON.stringify(result).slice(0,150))
    return result
  }
  const network=async(user,body)=>{
    const form=new FormData()
    for(const [k,v] of Object.entries(body))for(const s of [v].flat())form.append(k,s)
    const res=await handle(new Request('https://example.test/api/network',{method:'POST',headers:{'x-desk':'1'},body:form}),user,db)
    assert.equal(res.status,200)
    return res.json()
  }
  await api('',null,401)
  const one=await api('one')
  assert.deepEqual(one,{jobs:[],profile:null,contacts:[],campaigns:[],firms:[]})
  const profile={kind:'profile',name:'Example Electric',trades:'EV chargers, Electrical',areas:'Pasadena, Glendale',notes:'Tenant upgrades',email:'contact@example.com',phone:''}
  const saved=await api('one',profile)
  assert.equal(saved.id,'profile')
  await api('one',{...saved,areas:'Pasadena'})
  assert.equal((await api('one')).profile.areas,'Pasadena')
  const extended=await api('one',{...saved,projectTypes:'Office, retail',capacity:'Two crews'})
  assert.deepEqual((await api('one')).profile,extended)
  assert.match(profileText(extended),/Project types · Office, retail\nCapacity · Two crews/)
  await api('one',{...saved,capacity:'x'.repeat(121)},400)
  await api('one',{...saved,projectTypes:'x'.repeat(501)},400)
  await api('one',{...saved,email:'invalid'},400)
  const contact=await api('one',{kind:'contact',name:'Example',company:'Co',phone:'',email:'contact@example.org',stage:'Lead',due:'',notes:''})
  await api('one',{...contact,due:'2027-02-03',stage:'Client'})
  await api('one',{...contact,due:'2027-02-30'},400)
  await api('two',{...contact,stage:'Client'},404)
  await api('two',{kind:'contact',id:contact.id,remove:true},404)
  const draft={kind:'campaign',name:'Hello',subject:'Introduction',message:'Sample',stage:'Draft',recipients:[contact.id],reached:[]}
  await api('two',draft,400)
  const campaign=await api('one',draft)
  await api('one',{...campaign,stage:'Active',reached:[contact.id]})
  assert.deepEqual((await api('one')).campaigns[0].reached,[contact.id])
  assert.deepEqual(await api('two'),one)
  const register=async(user,role)=>(await network(user,{op:'register',name:user,role})).id
  const buyer=await register('GC','Contractor')
  const vendor=await register('one','Vendor')
  const alt=await register('one','Vendor')
  const other=await register('two','Vendor')
  const job={firm:buyer,op:'post',city:'Pasadena',trade:'Electrical',scope:'Lighting',title:'Office',due:new Date(Date.now()+86400000).toISOString()}
  await network('GC',{...job,audience:'private',target:[other,alt]})
  await network('GC',{...job,city:'Burbank',title:'School'})
  const myJobs=(await api('one')).jobs
  assert.equal(myJobs.length,2)
  assert.equal(myJobs.find(j=>j.private).firm,alt)
  assert.equal(myJobs.find(j=>!j.private).firm,vendor)
  assert.equal((await api('GC')).jobs.length,0)
  assert.equal((await api('stranger')).jobs.length,0)
  await register('stranger','Vendor')
  assert.equal((await api('stranger')).jobs.length,1)
  const matches=listings(myJobs,null).filter(j=>matchReasons(j,profile).length)
  assert.deepEqual(matches.map(m=>m.name),['Office'])
  assert.match(matches[0].href,/Invitations/)
  assert.deepEqual(matchReasons(matches[0],extended),['Trade · electrical','Service area · Pasadena','Project type · office'])
  assert.deepEqual(matchReasons(matches[0],{...extended,projectTypes:'Medical'}),matchReasons(matches[0],profile))
  assert.equal(matchReasons(matches[0],{...profile,trades:'Concrete'}).length,0)
  assert.equal(matchReasons(matches[0],{...profile,areas:''}).length,1)
  // Opportunity preferences are private and don't change the shareable company profile.
  const opportunity={kind:'opportunity',business:'Subcontractor',trades:'Electrical, Lighting',areas:'Pasadena',
    size:'$50K – $250K',sector:'Both',years:'0',certifications:'DBE',licenses:'C-10'}
  await api('',opportunity,401)
  for(const invalid of [{business:'unsupported'},{sector:'invalid'},{size:'bad'},{years:'-1'},{years:'2.5'},
    {licenses:'x'.repeat(501)},{trades:' , , '},{areas:'   '}])await api('one',{...opportunity,...invalid},400)
  const pref=await api('one',{...opportunity,id:'not-used',owner:'two'})
  assert.deepEqual(pref,{...opportunity,id:'opportunity'})
  assert.deepEqual((await api('one')).opportunity,pref)
  assert.equal((await api('two')).opportunity,undefined)
  assert.deepEqual((await api('one')).profile,extended)
  assert.equal(profileText(extended).includes('C-10'),false)
  assert.deepEqual(listings(myJobs,null).filter(j=>matchReasons(j,pref).length).map(m=>m.name),['Office'])
  const updated=await api('one',{...pref,trades:'Lighting',sector:'Private',years:'',certifications:'',licenses:''})
  assert.deepEqual((await api('one')).opportunity,updated)
  assert.equal(matchReasons({...matches[0],source:'Public works'},updated).length,0)
  assert.equal(matchReasons({...matches[0],source:'Public works'},pref).length,2)
  // Access by invitation does not determine a project's sector.
  assert.equal(matchReasons(matches[0],{...updated,sector:'Public'}).length,2)
  const removePref={kind:'opportunity',id:'opportunity',remove:true}
  await api('two',removePref,404)
  await api('one',removePref)
  assert.equal((await api('one')).opportunity,undefined)
  assert.deepEqual((await api('one')).profile,extended)
  const rows=['Saved','Estimating','Submitted','Lost','Won'].map((stage,i)=>({stage,amount:String(i*10)}))
  const stats=summary(rows)
  assert.equal(stats.open,30)
  assert.equal(stats.rate,'50%')
  assert.equal(stats.won,40)
  rows[2].stage='Won'
  assert.equal(summary(rows).open,10)
  assert.equal(summary(rows).rate,'67%')
  assert.equal(summary(rows).won,60)
  for(const {id,kind} of [campaign,contact,saved])await api('one',{id,kind,remove:true})
  const clean=await api('one')
  assert.equal(clean.profile,null)
  assert.equal(clean.contacts.length+clean.campaigns.length,0)
  console.log('Passed growth record, privacy, invitation, project match and pipeline checks.')
} finally {await sim.dispose()}
