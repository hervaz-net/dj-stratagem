import {getChatGPTUser} from '../../chatgpt-auth'
import {env} from 'cloudflare:workers'
export const dynamic='force-dynamic'
async function run(req:Request){
 const u=await getChatGPTUser()
 if(!u)return new Response(null,{status:401})
 const {STRIPE_SECRET_KEY:key,STRIPE_PRICE_ID:price}=env as any
 const reply=(data:any)=>Response.json(data,{headers:{'Cache-Control':'no-store'}})
 if(!key||!price)return reply({status:'Stripe setup required'})
 const home='https://dj-stratagem.polishedbunting.chatgpt.site/network?tab=Billing'
 async function stripe(path:string,body?:Record<string,string>,token?:string){
 const r=await fetch('https://api.stripe.com/v1/'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+key,...token?{'Idempotency-Key':token}:{}},body:body?new URLSearchParams(body):undefined})
 if(!r.ok)throw Error()
 return await r.json() as any
 }
 try{
 let customer=(await env.DB!.prepare('select customer from customers where owner=?').bind(u.userId).first<any>())?.customer
 const subs=customer?(await stripe('subscriptions?customer='+customer+'&status=all')).data:[]
 const plan=subs.find((x:any)=>!['canceled','incomplete_expired'].includes(x.status))
 const rate=await stripe('prices/'+encodeURIComponent(price))
 if(req.method==='GET')return reply({status:plan?.status||'Free',ready:true,customer:!!customer,plan:!!plan,price:new Intl.NumberFormat('en-US',{style:'currency',currency:rate.currency}).format(rate.unit_amount/100)+' every '+rate.recurring.interval_count+' '+rate.recurring.interval})
 if(req.headers.get('x-desk')!=='1')return new Response(null,{status:403})
 if(!customer){
 customer=(await stripe('customers',{email:u.email},'firm-'+u.userId)).id
 await env.DB!.prepare('insert or ignore into customers values(?,?)').bind(u.userId,customer).run()
 }
 if(plan||req.url.endsWith('?portal'))return reply({url:(await stripe('billing_portal/sessions',{customer,return_url:home})).url})
 const session=await stripe('checkout/sessions',{mode:'subscription',customer,'line_items[0][price]':price,'line_items[0][quantity]':'1',success_url:home,cancel_url:home},'sub-'+customer+'-'+Math.floor(Date.now()/1800000))
 return reply({url:session.url})
 }catch{return reply({status:'Stripe unavailable. Verify your account and plan settings.'})}
}
export const GET=run
export const POST=run
