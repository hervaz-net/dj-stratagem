export async function handle(req:Request,user:string,db:any,files:any){
  const get=req.method==='GET', url=new URL(req.url)
  const err=(message:string,status=400)=>Response.json({message},{status})
  if(!get&&req.headers.get('x-desk')!=='1')return err('Refresh and try again.',403)
  const data=get?url.searchParams:await req.formData()
  const v=(k:string)=>String(data.get(k)||'').trim().slice(0,3000)
  const op=v('op'),firm=v('firm'),job=v('job'),vendor=v('vendor'),id=crypto.randomUUID(),at=new Date().toISOString()
  const sql=(s:string,...a:any[])=>a.length?db.prepare(s).bind(...a):db.prepare(s)
  const all=async(s:string,...a:any[])=>(await sql(s,...a).all()).results
  const ok=(x:any={})=>Response.json(x,{headers:{'Cache-Control':'no-store'}})
  const firms=await all('select id,name,role,owner=? as mine from firms order by rowid',user)
  const me=firms.find((x:any)=>x.mine&&x.id===firm)
  if(!get&&op==='register'){
    if(!v('name')||!['Contractor','Vendor'].includes(v('role')))return err('Enter company information.')
    await sql('insert into firms values(?,?,?,?)',id,user,v('name').slice(0,100),v('role')).run()
    return ok({id})
  }
  if(get&&!firm)return ok({firms})
  if(!me)return err('Select your company.',403)

  // Keep pre-existing single invitations in jobs.target. Additional invitations
  // grant the same access without exposing other recipients or their quotes.
  const visible="(j.buyer=?1 or j.target='' or j.target=?1 or exists(select 1 from job_invitations i where i.job=j.id and i.vendor=?1))"
  if(get&&!v('file')){
    const jobs=await all("select j.* from jobs j where "+visible+" order by j.rowid desc",firm)
    const invites=await all("select i.* from job_invitations i join jobs j on j.id=i.job where j.buyer=? or i.vendor=?",firm,firm)
    for(const j of jobs) {
      if(j.buyer!==firm && j.target)j.target=firm
      if(j.buyer!==firm && j.winner && j.winner!==firm)j.winner='awarded'
    }
    const offers=await all('select o.* from offers o join jobs j on o.job=j.id where j.buyer=? or o.vendor=?',firm,firm)
    const events=await all("select e.* from events e join jobs j on j.id=e.job where "+visible+" and (j.buyer=?1 or e.vendor=?1 or e.vendor='') order by e.rowid",firm)
    const rfis=await all("select r.* from rfis r join jobs j on j.id=r.job where j.buyer=? or r.vendor=? order by r.rowid",firm,firm)
    const ratings=await all('select * from vendor_ratings where buyer=? order by at desc',firm)
    return ok({firms,jobs,offers,events,rfis,invites,ratings})
  }
  const isVendor=(x:string)=>firms.some((f:any)=>f.role==='Vendor'&&f.id===x)
  const targets=Array.from(new Set(data.getAll('target').map(String).filter(Boolean)))
  const due=Number.isFinite(Date.parse(v('due')))?new Date(v('due')).toISOString():''
  const invitation=(project:string,to:string)=>sql('insert or ignore into job_invitations(job,vendor,at) values(?,?,?)',project,to,at)
  if(!get&&op==='post'){
    if(me.role!=='Contractor')return err('Only contractors can post projects.',403)
    if((v('audience')==='private'&&!targets.length)||!targets.every(isVendor))return err('Select at least one subcontractor.')
    if(!['title','trade','city','scope'].every(v)||due<=at)return err('Add the project details and a future deadline.')
    await db.batch([sql('insert into jobs values(?,?,?,?,?,?,?,?,null)',id,firm,targets[0]||'',v('title'),v('city'),v('trade'),due,v('scope')),
      ...targets.map(t=>invitation(id,t))])
    return ok({id})
  }
  const j=await sql('select j.* from jobs j where '+visible+' and j.id=?2',firm,job).first()
  if(!j)return err('Unavailable project.',403)
  const buyer=j.buyer===firm
  if(get){
    const f=await sql("select * from events where job=? and id=? and kind='file'",job,v('file')).first()
    if(!f||(!buyer&&f.vendor&&f.vendor!==firm))return err('Unavailable document.',403)
    const obj=await files.get(f.id)
    return obj?new Response(obj.body,{headers:{'Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(f.body),'Content-Type':'application/octet-stream','Cache-Control':'private,no-store'}}):err('File missing.',404)
  }
  if(!buyer&&me.role!=='Vendor')return err('Use a vendor account.',403)
  if(op==='invite'){
    if(!buyer||j.winner||j.due<=at)return err('Only the posting contractor can invite bidders on an open project.',403)
    if(!targets.length||!targets.every(isVendor))return err('Select a subcontractor to invite.')
    await db.batch(targets.map(t=>invitation(job,t)))
    return ok()
  }
  if(op==='addendum'){
    if(!buyer||j.winner)return err('Only the posting contractor can amend an unawarded project.',403)
    if(!v('body')||(v('due')&&due<=at))return err('Include a change description and choose a future date if changing the deadline.')
    const body=JSON.stringify({text:v('body'),due,previousDue:j.due})
    const statements=[sql("insert into events select ?,id,'',buyer,?,'addendum',? from jobs where id=? and winner is null and due=?",id,body,at,job,j.due)]
    if(due)statements.push(sql("update jobs set due=? where id=? and exists(select 1 from events where id=?)",due,job,id))
    const r=await db.batch(statements)
    return r[0].meta.changes?ok():err('Project changed. Refresh and try again.',409)
  }
  if(op==='offer'){
    if(buyer||j.winner||j.due<=at||!/^\d{1,10}(\.\d{1,2})?$/.test(v('price'))||+v('price')<=0||!v('terms'))return err('Check bid amount, terms and closing time.')
    const key=job+'-'+firm
    const r=await sql("insert into offers(id,job,vendor,price,terms,stage) select ?,?,?,?,?,'Submitted' where exists(select 1 from jobs where id=? and winner is null and due>?) on conflict(id) do update set price=excluded.price,terms=excluded.terms where stage='Submitted'",key,job,firm,v('price'),v('terms'),job,at).run()
    return r.meta.changes?ok():err('Bidding closed.')
  }
  if(op==='answer'){
    const question=await sql('select * from rfis where job=? and id=?',job,v('rfi')).first()
    if(!question||question.author===firm||(!buyer&&question.vendor!==firm))return err('Only the recipient can answer this RFI.',403)
    if(!v('answer'))return err('Enter an answer.')
    const r=await sql('update rfis set answer=?,answered_at=? where id=? and answer is null',v('answer'),at,question.id).run()
    return r.meta.changes?ok():err('This RFI has already been answered.',409)
  }
  if(!buyer&&vendor!==firm)return err('Invalid recipient.',403)
  if(vendor&&(!isVendor(vendor)||(j.target&&j.target!==vendor&&!(await sql('select 1 from job_invitations where job=? and vendor=?',job,vendor).first()))))return err('Invalid recipient.',403)
  if(op==='rfi'){
    if(!vendor||!v('question'))return err('Select a subcontractor and enter a question.')
    await sql('insert into rfis(id,job,vendor,author,question,at) values(?,?,?,?,?,?)',id,job,vendor,firm,v('question'),at).run()
    return ok({id})
  }
  const event=(kind:string,body:string)=>sql('insert into events values(?,?,?,?,?,?,?)',id,job,vendor,firm,body,kind,at)
  if(op==='message'&&v('body')){await event('message',v('body')).run();return ok()}
  if(op==='upload'){
    const file=data.get('document')
    if(!(file instanceof File)||!file.size||file.size>10*1024*1024||!/[.](pdf|png|jpe?g|xlsx|docx|csv)$/i.test(file.name))return err('Choose a PDF, image, CSV or Office file up to 10 MB.')
    await files.put(id,await file.arrayBuffer());await event('file',file.name).run();return ok()
  }
  const o=await sql('select * from offers where job=? and vendor=?',job,vendor).first()
  if(!o)return err('Missing bid.')
  if(op==='award'&&buyer&&!j.winner&&v('delivery')){
    if(data.has('bidPrice')&&(v('bidPrice')!==o.price||v('bidTerms')!==o.terms))return err('The quote changed. Refresh and compare the current terms.',409)
    const result=await db.batch([
      sql('update jobs set winner=? where id=? and winner is null and exists(select 1 from offers where id=? and price=? and terms=?)',vendor,job,o.id,o.price,o.terms),
      sql("update offers set stage='Ordered',delivery=? where id=? and stage='Submitted' and exists(select 1 from jobs where id=? and winner=?)",v('delivery'),o.id,job,vendor),
      sql("insert into events select ?,?,?,?,?,'award',? where changes()=1",id,job,vendor,firm,v('reference')||job.slice(0,8).toUpperCase(),at)
    ])
    return result[0].meta.changes?ok():err('The project or quote changed. Refresh and review the bids.',409)
  }
  if(j.winner!==vendor)return err('No purchase order.',403)
  if(op==='rate'){
    if(!buyer)return err('Only the awarding contractor can rate performance.',403)
    if(!/^[1-5]$/.test(v('score')))return err('Choose a score from 1 to 5.')
    await sql('insert into vendor_ratings(job,buyer,vendor,score,notes,at) values(?,?,?,?,?,?) on conflict(job) do update set score=excluded.score,notes=excluded.notes,at=excluded.at',job,firm,vendor,+v('score'),v('notes'),at).run()
    return ok()
  }
  let change
  if(op==='ship'&&!buyer&&v('tracking'))change=sql("update offers set stage='Shipped',delivery=delivery||? where id=? and stage='Ordered'",' · '+v('tracking'),o.id)
  if(op==='receive'&&buyer)change=sql("update offers set stage='Received' where id=? and stage='Shipped'",o.id)
  if(op==='invoice'&&!buyer&&/^https:\/\/invoice\.stripe\.com\/i\/[a-zA-Z0-9_#?%=.\/-]+$/.test(v('invoice')))change=sql("update offers set invoice=? where id=? and receipt is null",v('invoice'),o.id)
  if(op==='receipt'&&buyer&&v('receipt'))change=sql("update offers set receipt=? where id=? and receipt is null",v('receipt'),o.id)
  return change&&(await change.run()).meta.changes?ok():err('Check this action and its details.')
}
