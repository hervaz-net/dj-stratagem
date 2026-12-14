import {z} from 'zod'
import {opportunitySchema} from '../../../src/opportunity.mjs'

const name=z.string().trim().min(1).max(120)
const short=z.string().trim().max(120)
const notes=z.string().trim().max(2500)
const email=z.union([z.literal(''),z.string().max(254).email()])
const key=z.string().uuid()
const profile=z.object({
  kind:z.literal('profile'),name,trades:z.string().trim().min(1).max(500),
  areas:z.string().trim().max(500),projectTypes:z.string().trim().max(500).optional(),
  capacity:short.optional(),email,phone:short,notes
})
const contact=z.object({
  kind:z.literal('contact'),id:key.optional(),name,company:short,phone:short,email,notes,
  stage:z.enum(['Lead','In conversation','Client','Partner','Inactive']),due:z.union([z.literal(''),z.string().date()])
})
const campaign=z.object({
  kind:z.literal('campaign'),id:key.optional(),name,subject:z.string().trim().min(1).max(160).regex(/^[^\r\n]+$/),
  message:notes.min(1),stage:z.enum(['Draft','Active','Complete']),
  recipients:z.array(key).max(100),reached:z.array(key).max(100)
})
const entry=z.discriminatedUnion('kind',[profile,contact,campaign,opportunitySchema])
const remove=z.object({remove:z.literal(true),kind:z.enum(['profile','contact','campaign','opportunity']),id:z.string().min(1).max(64)})
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})

export async function growth(req:Request,user:string,db:D1Database){
  if(!user)return json({message:'Sign in to open your workspace.'},401)
  if(req.method==='GET'){
    const [saved,firms,listings]=await db.batch<Record<string,unknown>>([
      db.prepare('select body from growth where owner=? order by updated desc').bind(user),
      db.prepare('select id,role,name from firms where owner=? order by rowid').bind(user),
      // Rank eligible companies so a private listing always opens with the invited account.
      db.prepare(`with accessible as (
        select j.id,j.title,j.trade,j.city,j.scope,j.due,b.name as company,f.id as firm,
        case when j.target<>'' then 1 else 0 end as private,
        row_number() over(partition by j.id order by case when f.role='Vendor' then 0 else 1 end,f.rowid) as pos
        from jobs j join firms b on j.buyer=b.id join firms f on f.owner=? and f.id<>j.buyer
        where j.winner is null and j.due>? and (j.target='' or j.target=f.id or
          exists(select 1 from job_invitations i where i.job=j.id and i.vendor=f.id))
      ) select * from accessible where pos=1 order by due`).bind(user,new Date().toISOString())
    ])
    const rows=saved.results.map(row=>JSON.parse(String(row.body)))
    return json({opportunity:rows.find(r=>r.kind==='opportunity'),firms:firms.results,jobs:listings.results,profile:rows.find(r=>r.kind==='profile')||null,
      contacts:rows.filter(r=>r.kind==='contact'),campaigns:rows.filter(r=>r.kind==='campaign')})
  }
  if(req.method!=='POST'||req.headers.get('content-type')?.split(';')[0]!=='application/json')return json({message:'Use a JSON request.'},400)
  const raw=await req.json().catch(()=>null)
  const deletion=remove.safeParse(raw)
  if(deletion.success){
    const {id,kind}=deletion.data
    const result=await db.prepare('delete from growth where owner=? and kind=? and id=?').bind(user,kind,id).run()
    return result.meta.changes?json({removed:id}):json({message:'Record unavailable.'},404)
  }
  const parsed=entry.safeParse(raw)
  if(!parsed.success)return json({message:'Check the '+parsed.error.issues[0].path.join(' ')+' field and try again.'},400)
  const record=parsed.data
  if(record.kind==='campaign'){
    const people=(await db.prepare("select id from growth where owner=? and kind='contact'").bind(user).all()).results
    const allowed=new Set(people.map(p=>p.id))
    record.recipients=[...new Set(record.recipients)]
    record.reached=[...new Set(record.reached)]
    if(record.recipients.some(id=>!allowed.has(id))||record.reached.some(id=>!record.recipients.includes(id)))return json({message:'Review the selected contacts.'},400)
  }
  const singleton=record.kind==='profile'||record.kind==='opportunity'
  const id=singleton?record.kind:record.id||crypto.randomUUID()
  const item={...record,id}
  const updated=new Date().toISOString()
  const body=JSON.stringify(item)
  if(!singleton&&record.id){
    const r=await db.prepare('update growth set body=?,updated=? where owner=? and kind=? and id=?').bind(body,updated,user,record.kind,id).run()
    if(!r.meta.changes)return json({message:'Record unavailable.'},404)
  }else{
    await db.prepare('insert into growth(owner,kind,id,body,updated) values(?,?,?,?,?) on conflict(owner,kind,id) do update set body=excluded.body,updated=excluded.updated').bind(user,record.kind,id,body,updated).run()
  }
  return json(item)
}
