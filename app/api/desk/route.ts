import {getChatGPTUser} from '../../chatgpt-auth'
import {env} from 'cloudflare:workers'
export const dynamic='force-dynamic'
const fail=(status=400)=>new Response(null,{status})
export async function GET(){
 const u=await getChatGPTUser();if(!u)return fail(401)
 const {results}=await env.DB!.prepare('select id,body from records where owner=? order by rowid desc').bind(u.userId).all()
 return Response.json(results.map(x=>({...JSON.parse(String(x.body)),id:x.id})),{headers:{'Cache-Control':'private,no-store'}})
}
export async function POST(req:Request){
 const u=await getChatGPTUser();if(!u)return fail(401)
 if(req.headers.get('content-type')!=='application/json')return fail()
 const {id,remove,...data}=await req.json() as any
 if(id && typeof id!=='string')return fail()
 if(remove){await env.DB!.prepare('delete from records where id=? and owner=?').bind(id,u.userId).run();return Response.json(true)}
 if(!['name','city','trade','due','stage','notes','amount','vendor'].every(k=>typeof data[k]==='string'&&data[k].length<3000)||!data.name.trim()||!Number.isFinite(+data.amount)||+data.amount<0||!['Saved','Estimating','Submitted','Won','Lost'].includes(data.stage))return fail()
 const key=id||crypto.randomUUID()
 const result=await env.DB!.prepare('insert into records(id,owner,body) values(?,?,?) on conflict(id) do update set body=excluded.body where owner=excluded.owner').bind(key,u.userId,JSON.stringify(data)).run()
 return result.meta.changes?Response.json({id:key}):fail(403)
}
