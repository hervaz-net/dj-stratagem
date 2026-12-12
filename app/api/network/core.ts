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
 await sql('insert into firms values(?,?,?,?)',id,user,v('name').slice(0,100),v('role')).run();return ok({id})
 }
 if(get&&!firm)return ok({firms})
 if(!me)return err('Select your company.',403)
 if(get&&!v('file')){
 const jobs=await all("select * from jobs where buyer=? or target='' or target=? order by rowid desc",firm,firm)
 const offers=await all('select o.* from offers o join jobs j on o.job=j.id where j.buyer=? or o.vendor=?',firm,firm)
 const events=await all("select e.* from events e join jobs j on j.id=e.job where j.buyer=? or e.vendor=? or (e.vendor='' and (j.target='' or j.target=?)) order by e.rowid",firm,firm,firm)
 return ok({firms,jobs,offers,events})
 }
 if(!get&&op==='post'){
 const t=v('target')
 if(me.role!=='Contractor'||(t&&!firms.some((x:any)=>x.role==='Vendor'&&x.id===t)))return err('Choose an eligible vendor.')
 if(!['title','trade','city','scope'].every(v)||!Number.isFinite(Date.parse(v('due')))||v('due')<=at)return err('Add a scope and a future closing time.')
 await sql('insert into jobs values(?,?,?,?,?,?,?,?,null)',id,firm,t,v('title'),v('city'),v('trade'),v('due'),v('scope')).run()
 return ok({id})
 }
 const j=await sql('select * from jobs where id=?',job).first()
 if(!j||j.buyer!==firm&&j.target&&j.target!==firm)return err('Unavailable project.',403)
 const buyer=j.buyer===firm
 if(get){
 const f=await sql("select * from events where job=? and id=? and kind='file'",job,v('file')).first()
 if(!f||(!buyer&&f.vendor&&f.vendor!==firm))return err('Unavailable document.',403)
 const obj=await files.get(f.id)
 return obj?new Response(obj.body,{headers:{'Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(f.body),'Content-Type':'application/octet-stream','Cache-Control':'private,no-store'}}):err('File missing.',404)
 }
 if(!buyer&&me.role!=='Vendor')return err('Use a vendor account.',403)
 if(op==='offer'){
 if(buyer||j.winner||j.due<=at||!/^\d{1,10}(\.\d{1,2})?$/.test(v('price'))||+v('price')<=0||!v('terms'))return err('Check bid amount, terms and closing time.')
 const key=job+'-'+firm
 const r=await sql("insert into offers(id,job,vendor,price,terms,stage) select ?,?,?,?,?,'Submitted' where exists(select 1 from jobs where id=? and winner is null) on conflict(id) do update set price=excluded.price,terms=excluded.terms where stage='Submitted'",key,job,firm,v('price'),v('terms'),job).run()
 return r.meta.changes?ok():err('Bidding closed.')
 }
 if(!buyer&&vendor!==firm||vendor&&(!firms.some((x:any)=>x.id===vendor&&x.role==='Vendor')||j.target&&j.target!==vendor))return err('Invalid recipient.',403)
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
 const result=await db.batch([sql('update jobs set winner=? where id=? and winner is null',vendor,job),sql("update offers set stage='Ordered',delivery=? where id=? and stage='Submitted' and exists(select 1 from jobs where id=? and winner=?)",v('delivery'),o.id,job,vendor)])
 return result[0].meta.changes?ok():err('Already awarded.')
 }
 if(j.winner!==vendor)return err('No purchase order.',403)
 let change
 if(op==='ship'&&!buyer&&v('tracking'))change=sql("update offers set stage='Shipped',delivery=delivery||? where id=? and stage='Ordered'",' · '+v('tracking'),o.id)
 if(op==='receive'&&buyer)change=sql("update offers set stage='Received' where id=? and stage='Shipped'",o.id)
 if(op==='invoice'&&!buyer&&/^https:\/\/invoice\.stripe\.com\/i\/[a-zA-Z0-9_#?%=.\/-]+$/.test(v('invoice')))change=sql("update offers set invoice=? where id=? and receipt is null",v('invoice'),o.id)
 if(op==='receipt'&&buyer&&v('receipt'))change=sql("update offers set receipt=? where id=? and receipt is null",v('receipt'),o.id)
 return change&&(await change.run()).meta.changes?ok():err('Check this action and its details.')
}
