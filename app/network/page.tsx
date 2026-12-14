'use client'
import {useState,useEffect,useRef} from 'react'
import {Building2,Plus,RefreshCw,Paperclip,Printer,MapPin} from 'lucide-react'
import {Mark} from '../../src/Brand'
import {Audience, Projects, ProjectRoom} from './Contractor'
import './contractor.css'
const tabs=['Opportunities','Invitations','Bids','Orders','Billing']
const date=(s:string)=>new Date(s).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})
const dollars=(s:string)=>Number(s).toLocaleString('en-US',{currency:'USD',style:'currency'})
function field(name:string,label:string,type='text',value=''){
 return <label>{label}{type==='area'?<textarea required rows={3} name={name} maxLength={3000} defaultValue={value}/>:<input required name={name} type={type} defaultValue={value} min={type==='number'?0.01:undefined} step={type==='number'?0.01:undefined} maxLength={500}/>}</label>
}
export default function Network(){
 const [data,D]=useState<any>({firms:[],jobs:[],events:[],offers:[],rfis:[],invites:[],ratings:[]}),[firm,F]=useState(''),[tab,T]=useState(tabs[0]),[selected,J]=useState(''),[modal,M]=useState(''),[busy,B]=useState(false),[notice,N]=useState(''),[query,Q]=useState(''),[feed,A]=useState<any>(null),[billing,L]=useState<any>(null),[loading,H]=useState(true),[recipient,V]=useState('')
 const version=useRef(0)
 const {firms,jobs,offers,events}=data
 const mine=firms.filter((x:any)=>x.mine),me=mine.find((x:any)=>x.id===firm),buyer=me?.role==='Contractor',vendors=firms.filter((x:any)=>x.role==='Vendor')
 const name=(id:string)=>firms.find((x:any)=>x.id===id)?.name||'All companies'
 const job=jobs.find((x:any)=>x.id===selected),own=job?.buyer===firm,thread=own?recipient:firm
 const recipients=vendors.filter((x:any)=>!job?.target||x.id===job.target||data.invites.some((i:any)=>i.job===selected&&i.vendor===x.id))
 const award=events.find((e:any)=>e.job===selected&&e.kind==='award')
 const bids=offers.filter((x:any)=>x.job===selected),order=bids.find((x:any)=>x.vendor===job?.winner)
 const current=bids.find((x:any)=>x.vendor===firm)
 async function load(id:string,initial=false){
 const stamp=++version.current
 try{
 const res=await fetch('/api/network?firm='+encodeURIComponent(id),{cache:'no-store'})
 const d:any=await res.json()
 if(!res.ok)throw Error(d.message)
 if(stamp!==version.current)return
 if(!id&&initial){
 const prefersGC=new URLSearchParams(location.search).get('tab')==='Projects'
 const owned=d.firms.filter((x:any)=>x.mine)
 const preferred=owned.filter((x:any)=>!prefersGC||x.role==='Contractor')
 const target=new URLSearchParams(location.search)
 const first=preferred.find((x:any)=>x.id===target.get('firm'))||preferred.find((x:any)=>x.id===localStorage.getItem('firm'))||preferred[0]||owned[0]
 if(first){
   if(target.get('job'))J(target.get('job')!)
   return await load(first.id)
 }
 }
 D({jobs:[],offers:[],events:[],rfis:[],invites:[],ratings:[],...d});F(id);localStorage.setItem('firm',id)
 }catch(e:any){N(e.message||'Unable to load companies.')}finally{if(stamp===version.current)H(false)}
 }
 function feedLoad(){A(null);fetch('/api/feed').then(r=>r.json()).then(A).catch(()=>A({available:false,jobs:[]}))}
 useEffect(()=>{const params=new URLSearchParams(location.search);const t=params.get('tab');if(params.get('new')==='company'){M('Company');history.replaceState(history.state,'','/network')}if(t&&(tabs.includes(t)||t==='Projects'))T(t);load('',true);feedLoad();fetch('/api/billing').then(r=>r.json()).then(L).catch(()=>L({status:'Billing unavailable'}))},[])
 function open(id=''){if(!id&&location.search.includes('job='))history.replaceState(history.state,'','?tab='+tab);J(id);V('');N('');window.scrollTo(0,0)}
 function go(t:string){T(t);open();Q('');history.replaceState(null,'','?tab='+t)}
 async function pay(portal=false){B(true);try{const r=await fetch('/api/billing'+(portal?'?portal':''),{method:'POST',headers:{'x-desk':'1'}});const a:any=await r.json();if(a.url)location.assign(a.url);else N(a.status)}catch{N('Could not open Stripe.')}finally{B(false)}}
 function form(op:string,title:string,content:any,vendor=thread,after?:string){
 return <form className="stack" onSubmit={async e=>{
 e.preventDefault();if(busy)return
 const el=e.currentTarget,f=new FormData(el)
 f.set('firm',firm);f.set('job',selected);f.set('vendor',String(f.get('recipient')||vendor||''));f.set('op',op)
 if(f.get('due')){
   const time=new Date(String(f.get('due')))
   if(!Number.isFinite(time.getTime())||time.getTime()<=Date.now()){N('Choose a future deadline.');return}
   f.set('due',time.toISOString())
 }
 B(true);N('')
 try{
 const res=await fetch('/api/network',{method:'POST',headers:{'x-desk':'1'},body:f})
 const r:any=await res.json();if(!res.ok)throw Error(r.message)
 el.reset();M('')
 if(op==='register'){go(f.get('role')==='Contractor'?'Projects':'Opportunities');await load(r.id)}
 else{await load(firm);if(op==='post'){go('Projects');open(r.id)}}
 N(after||'Saved.')
 }catch(e:any){N(e.message||'Please retry.')}finally{B(false)}
 }}>{content}<button className="orange" disabled={busy}>{title}</button></form>
 }
 const list=jobs.filter((j:any)=>{
 const related=offers.filter((o:any)=>o.job===j.id)
 const relevant=tab==='Orders'?related.some((o:any)=>o.vendor===j.winner):tab==='Bids'?related.length:tab==='Invitations'?(j.target||data.invites.some((i:any)=>i.job===j.id&&i.vendor===firm)):!j.target&&(j.buyer===firm||(!j.winner&&Date.parse(j.due)>Date.now()))
 return relevant&&[j.title,j.trade,j.city,name(j.buyer)].join(' ').toLowerCase().includes(query.toLowerCase())
 })
 return <div className="stratagem-site"><div className="net"><header><nav><a className="brand" href="/"><Mark/>D&amp;J Stratagem</a><div className="entry"><a className="go-workspace" href="/workspace">Workspace</a>{mine.length>0&&<select aria-label="Active company" disabled={busy} value={firm} onChange={e=>{go(mine.find((x:any)=>x.id===e.target.value)?.role==='Contractor'?'Projects':'Opportunities');H(true);load(e.target.value)}}>{mine.map((x:any)=><option key={x.id} value={x.id}>{x.name} · {x.role}</option>)}</select>}<button className="dark" onClick={()=>{N('');M('Company')}}><Plus/>Company</button></div></nav></header>
 <section><div className="row"><small><i/>Trade network</small>{buyer&&<button className="gc-switch" aria-pressed={tab==='Projects'} onClick={()=>go('Projects')}>My projects</button>}<button onClick={()=>{load(firm,true);feedLoad()}}><RefreshCw/>Refresh</button></div>
 <div className="tabs">{tabs.map(t=><button key={t} className={t===tab?'active':''} onClick={()=>go(t)}>{t}</button>)}</div>
 {notice&&<div role="status" className="toast" onClick={()=>N('')}>{notice}</div>}
 {modal&&<div className="shade"><article className="panel"><div className="row"><h2>{modal==='Company'?'Add company':'Post project'}</h2><button onClick={()=>{M('');N('')}}>Close</button></div>
 {modal==='Company'?form('register','Create workspace',<>
   {field('name','Company name')}
   <label>Account type<select name="role"><option value="Contractor">General contractor</option><option value="Vendor">Subcontractor / vendor</option></select></label>
   <p>Contractors post projects. Subcontractors quote work and fulfill orders. Other network members can see the company name and role. Profiles are self-reported.</p>
 </>):form('post','Post project',<>
   {field('title','Project title')}
   <div className="pair">{field('city','City')}{field('trade','Trade')}</div>
   {field('due','Bid deadline in your local time','datetime-local')}
   {field('scope','Scope of work','area')}
   <Audience vendors={vendors} ratings={data.ratings}/>
 </>,'','Project posted.')}
 </article></div>}
 {tab==='Billing'?<><h2>Subscription</h2><article className="panel"><small>Account billing</small><h3>{billing?.status||'Loading…'}</h3>{billing?.ready?<><p>Professional · {billing.price} per account, recurring. Covers all your companies.</p><div className="actions">{!billing.plan&&<button disabled={busy} className="orange" onClick={()=>pay()}>Review subscription on Stripe</button>}{billing.customer&&<button className="dark" disabled={busy} onClick={()=>pay(true)}>Manage billing and invoices</button>}</div></>:<p>You can still manage projects, bids, and purchase orders in your workspace.</p>}</article><article className="panel"><h3>Vendor payments</h3><p>Open a purchase order to review the vendor’s Stripe invoice. Verify the payee and amount before paying. Record your payment reference after checkout.</p><button className="outline" onClick={()=>go('Orders')}>View orders</button></article></>:loading?<p>Loading companies…</p>:tab==='Projects'&&!buyer?<article className="panel gc-empty">
   <Building2/><h2>For General Contractors</h2><p>Choose a contractor company to post projects, invite subcontractors, and compare quotes.</p>
   {mine.some((x:any)=>x.role==='Contractor')?<button className="orange" onClick={()=>load(mine.find((x:any)=>x.role==='Contractor').id)}>Open contractor projects</button>:<button className="orange" onClick={()=>M('Company')}>Add contractor company</button>}
 </article>:!me?<article className="panel"><Building2/><h2>Join the trade network</h2><p>Set up a contractor to request pricing or a vendor to bid on work.</p><button className="orange" onClick={()=>M('Company')}>Add company</button></article>:!job&&tab==='Projects'?<Projects data={data} firm={firm} name={name} open={open} post={()=>M('post')}/>:!job?<><div className="row"><h2>{tab}</h2>{buyer&&<button className="orange" onClick={()=>M('post')}><Plus/>Post project</button>}</div>
 <input className="search" placeholder="Search project, company, city or trade" value={query} onChange={e=>Q(e.target.value)}/>
 {list.map((j:any)=><button className="listing" key={j.id} onClick={()=>open(j.id)}><div><em>{j.trade}</em><h3>{j.title}</h3><b>{name(j.buyer)} · {j.city}</b></div><div>{j.winner?offers.find((o:any)=>o.job===j.id&&o.vendor===j.winner)?.stage||'Awarded':(Date.parse(j.due)<=Date.now()?'Closed ':'Due ')+date(j.due)}</div></button>)}
 {!list.length&&<p>{query?'No matches.':'No '+tab.toLowerCase()+' for this company yet.'}</p>}</>:null}
 {tab==='Opportunities'&&!job&&<article className="panel"><small><MapPin/>Public works · Laguna Niguel</small>
 {feed?.jobs?.map((x:any)=><div className="listing" key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.title}</a><b>{x.when} PT</b></div>)}
 <p>{!feed?'Checking the city board…':!feed.available?'City feed unavailable.':!feed.jobs.length?'No open listings could be confirmed.':'Confirm dates and submit through the city.'}</p><a href="https://www.cityoflagunaniguel.org/Bids.aspx" target="_blank" rel="noreferrer">City bid board</a> · <a href="https://ppmoe.dot.ca.gov/des/oe/weekly-ads/all-adv-projects.php" target="_blank" rel="noreferrer">Caltrans contracts</a></article>}
 {job&&!loading&&<div key={job.id}>
    <button className="back" onClick={()=>open()}>Back to {tab.toLowerCase()}</button>
    <ProjectRoom job={job} firm={firm} data={data} vendors={vendors} name={name} form={form} start={tab} observer={buyer&&!own}
      orderPanel={order&&<article className="panel po"><div className="row"><small>PO · {job.id.slice(0,8).toUpperCase()}</small><button onClick={()=>print()}><Printer/>Print</button></div><h3>{name(job.buyer)} / {name(order.vendor)}</h3>{award&&<p>Contract {award.body} · Awarded {date(award.at)}</p>}<p>{job.title} · {dollars(order.price)}</p><em>{order.stage}</em><p>{job.scope}</p><p>{order.terms}</p><strong>Delivery</strong><p>{order.delivery}</p>
 {!own&&order.stage==='Ordered'&&form('ship','Mark shipped',field('tracking','Carrier and tracking reference'))}
 {own&&order.stage==='Shipped'&&form('receive','Confirm receipt',null,order.vendor)}
 <hr/><strong>Payment</strong>{order.receipt?<p>Buyer-reported reference · {order.receipt}</p>:<>{order.invoice&&<p><a className="dark" href={order.invoice} target="_blank" rel="noreferrer">Review Stripe invoice</a></p>}{own?form('receipt','Record payment',<><b>Manual record only. Confirm payment with the vendor first.</b>{field('receipt','Payment reference')}</>,order.vendor):form('invoice','Share invoice',field('invoice','Stripe hosted invoice URL','url',order.invoice||''))}</>}</article>}
      bidPanel={!own&&!buyer&&!job.winner&&Date.parse(job.due)>Date.now()&&<article className="panel"><h3>{current?'Revise bid':'Submit a bid'}</h3>{form('offer',current?'Update bid':'Submit to contractor',<>{field('price','Total USD','number',current?.price)}{field('terms','Terms and exclusions','area',current?.terms)}<b>Visible to {name(job.buyer)} immediately.</b></>,firm,'Bid delivered to the contractor.')}</article>}
      messages={<aside className="panel"><h3>Messages and files</h3>
 {own&&<select aria-label="Recipient" value={recipient} onChange={e=>V(e.target.value)}><option value="">{job.target? "All invited subcontractors":"All network members"}</option>{recipients.map((x:any)=><option key={x.id} value={x.id}>{x.name} · {x.id.slice(0,6)} {events.some((ev:any)=>ev.job===job.id&&ev.author===x.id)?'· replied':''}</option>)}</select>}
 <p>{own?thread?'Private with '+name(thread):job.target?'Shared with all invited companies':'Shared with all members':buyer?'Shared with all members':'Replies go to '+name(job.buyer)}</p>
 {events.filter((x:any)=>x.job===job.id&&['file','message'].includes(x.kind)&&(!x.vendor||x.vendor===thread)).map((x:any)=><div className="msg" key={x.id}><b>{name(x.author)} · {date(x.at)} {x.vendor?'':'· Shared'}</b>{x.kind==='file'?<a href={'/api/network?firm='+firm+'&job='+job.id+'&file='+x.id} download><Paperclip/>{x.body}</a>:<p>{x.body}</p>}</div>)}
 {(own||!buyer)&&<div key={thread}>{form('message','Send message',field('body','Message','area'))}<hr/>{form('upload','Upload document',<label>PDF, JPG, PNG, CSV, DOCX or XLSX · 10 MB<input type="file" name="document" required accept=".pdf,.png,.jpg,.jpeg,.csv,.docx,.xlsx"/></label>)}</div>}</aside>}/>
 </div>}
 </section></div></div>
}
