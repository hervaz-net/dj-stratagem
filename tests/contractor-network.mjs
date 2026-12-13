// Run with node tests/contractor-network.mjs. All data stays in this temporary D1.
import {Miniflare} from 'miniflare'
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {handle} from '../app/api/network/core.ts'

const env = new Miniflare({modules:true,script:'export default {fetch(){return new Response()}}',
  d1Databases:['DB'],r2Buckets:['BUCKET'],cf:false})
try {
  const db=await env.getD1Database('DB')
  const files=await env.getR2Bucket('BUCKET')
  for(const file of readdirSync('drizzle').sort().filter(f=>f.endsWith('.sql'))){
    for(const sql of readFileSync('drizzle/'+file,'utf8').split('--> statement-breakpoint')){
      if(sql.trim())await db.prepare(sql.trim()).run()
    }
  }
  const request=async (user,fields,status=200)=>{
    const url=new URL('https://example.test/api/network')
    const init={headers:{'x-desk':'1'}}
    if(fields.op){
      init.method='POST'
      init.body=new FormData()
      for(const [key,value] of Object.entries(fields)){
        for(const v of [value].flat())init.body.append(key,v)
      }
    }else url.search=new URLSearchParams(fields).toString()
    const res=await handle(new Request(url,init),user,db,files)
    const body=await res.text()
    assert.equal(res.status,status,(fields.op||'read')+' · '+body.slice(0,150))
    return fields.file?body:JSON.parse(body)
  }
  const register=async (name,role='Vendor')=>(await request(name,{op:'register',role,name})).id
  const contractor=await register('GC','Contractor')
  const a=await register('One'), b=await register('Two'), c=await register('Three')
  const later=d=>new Date(Date.now()+86400000*d).toISOString()
  const project={firm:contractor,op:'post',title:'Office',city:'Irvine',scope:'Line items',trade:'Electrical',due:later(2)}
  await request('GC',{...project,audience:'private'},400)
  await request('GC',{...project,due:later(-1)},400)
  await request('One',{...project,firm:a},403)
  const job=(await request('GC',{...project,audience:'private',target:[a,b]})).id
  const gc=(p={},status=200)=>request('GC',{firm:contractor,job,...p},status)
  const one=(p={},status=200)=>request('One',{firm:a,job,vendor:a,...p},status)
  const two=(p={},status=200)=>request('Two',{firm:b,job,vendor:b,...p},status)
  const three=(p={},status=200)=>request('Three',{firm:c,job,vendor:c,...p},status)
  assert.equal((await one()).jobs.length,1)
  assert.equal((await two()).jobs[0].target,b)
  assert.equal((await three()).jobs.length,0)
  await three({op:'offer',price:'12',terms:'cash'},403)
  await one({op:'invite',target:c},403)
  await request('Two',{firm:contractor},403)
  const rfi=await one({op:'rfi',question:'Include test?'})
  await one({op:'answer',rfi:rfi.id,answer:'Self'},403)
  await two({op:'answer',rfi:rfi.id,answer:'No'},403)
  await gc({op:'answer',rfi:rfi.id,answer:'Yes'})
  await gc({op:'answer',rfi:rfi.id,answer:'Duplicate'},409)
  assert.equal((await one()).rfis[0].answer,'Yes')
  assert.equal((await two()).rfis.length,0)
  const other=await gc({op:'rfi',vendor:b,question:'Can you deliver?'})
  await two({op:'answer',rfi:other.id,answer:'Yes'})
  await gc({op:'upload',vendor:a,document:new File(['for One'],'plan.pdf')})
  const doc=(await one()).events[0].id
  assert.equal(await one({file:doc}),'for One')
  await two({file:doc},403)
  const due=later(5)
  await two({op:'addendum',body:'Extra'},403)
  await gc({op:'addendum',body:'Include test',due})
  assert.equal((await two()).jobs[0].due,due)
  assert.equal((await two()).events.length,1)
  await gc({op:'invite',target:c})
  assert.equal((await three()).events[0].kind,'addendum')
  await one({op:'offer',price:'130',terms:'includes test'})
  await two({op:'offer',price:'100',terms:'excluding parts'})
  assert.equal((await two()).offers.length,1)
  assert.equal((await gc()).offers.length,2)
  const award={op:'award',vendor:a,delivery:'Mon',reference:'GC-507',bidTerms:'includes test'}
  await gc({...award,bidPrice:'129'},409)
  await gc({...award,bidPrice:'130'})
  assert.equal((await one()).events.find(e=>e.kind==='award').body,'GC-507')
  assert.equal((await two()).events.some(e=>e.kind==='award'),false)
  await gc({...award,vendor:b},403)
  await gc({op:'invite',target:c},403)
  await gc({op:'addendum',body:'changed'},403)
  await one({op:'ship',tracking:'tracking'})
  await gc({op:'receive',vendor:a})
  await one({op:'rate',score:'5'},403)
  await gc({op:'rate',vendor:b,score:'5'},403)
  await gc({op:'rate',vendor:a,score:'6'},400)
  await gc({op:'rate',vendor:a,score:'4',notes:'Good'})
  await gc({op:'rate',vendor:a,score:'5',notes:'On time'})
  assert.deepEqual((await gc()).ratings.map(r=>r.score),[5])
  assert.deepEqual((await one()).ratings,[])
  assert.deepEqual((await two()).ratings,[])
  const open=(await request('GC',project)).id
  await gc({job:open,op:'invite',target:b})
  assert.equal((await two()).invites.some(i=>i.job===open),true)
  assert.equal((await three()).jobs.find(j=>j.id===open).target,'')
  console.log('Passed project, invitation, privacy, document, RFI, deadline, addendum, bid, award and rating checks.')
} finally {await env.dispose()}
