'use client'
import {useState,useEffect,useRef} from 'react'
import {Building2,Warehouse,School,MapPin,Plus,Search,X,HardHat,LayoutDashboard,Download} from 'lucide-react'
const examples=[
 ['Pasadena Office Renovation','Pasadena','Electrical','280k–340k','2027-01-18','Replace tenant lighting and branch circuits across two floors. Include testing and after-hours tie-ins.'],
 ['Harbor Logistics Center','Long Beach','Concrete','450k–610k','2027-01-23','Price a reinforced slab and loading apron. Include forming, finish work and curing.'],
 ['Westside Learning Center','Santa Monica','Mechanical','125k–180k','2027-02-04','Replace rooftop units and classroom ductwork. Include controls and commissioning.']
].map(([name,city,trade,range,due,notes])=>({name,city,trade,range,due,notes,stage:'Saved',amount:'',vendor:''}))
const stages=['Saved','Estimating','Submitted','Won','Lost']
const cash=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})
const date=(s:string)=>s?new Date(s+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'Unscheduled'
export default function Page(){
 const [desk,D]=useState(false),[rows,R]=useState<any[]>([]),[item,I]=useState<any>(null),[filter,F]=useState('All'),[q,Q]=useState(''),[error,E]=useState(''),[busy,B]=useState(false),[status,S]=useState('Loading…'),[del,Z]=useState(false)
 const ref=useRef<HTMLDialogElement>(null)
 async function refresh(){try{let r=await fetch('/api/desk');if(!r.ok)throw Error();R(await r.json());S('')}catch{S('Your private workspace requires a signed-in account. Reload to retry.')}}
 useEffect(()=>{refresh()},[])
 function go(d:boolean){D(d);F('All');Q('');window.scrollTo(0,0)}
 function edit(x:any){I(x);Z(false);E('');ref.current?.showModal()}
 async function save(data:any){
 B(true);try{const r=await fetch('/api/desk',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!r.ok)throw Error();await refresh();ref.current?.close();go(true)}catch{E('Could not save. Check your connection and sign-in, then retry.')}finally{B(false)}}
 const visible=rows.filter(x=>(filter==='All'||x.stage===filter)&&[x.name,x.city,x.trade,x.vendor].join(' ').toLowerCase().includes(q.toLowerCase()))
 function report(){const keys=['name','city','trade','due','vendor','stage','amount'];const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[keys.join(','),...visible.map(x=>keys.map(k=>'"'+String(x[k]).replace(/^[\s=+@-]/,"'$&").replaceAll('"','""')+'"').join(','))].join('\n')],{type:'text/csv'}));a.download='stratagem-bids.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 return <><header><nav><button className="brand" onClick={()=>go(false)}><svg width="38" height="36" viewBox="0 0 38 36" fill="#f45821"><path d="M0 32 15 3h8L8 32zm12 0L25 7l4 8-9 17zm12 0 7-13 7 13z"/></svg>D&amp;J Stratagem</button>
 {!desk&&<div className="links"><a href="#projects">Dashboard</a><a href="/network">Trade</a><a href="#pricing">Pricing</a></div>}
 <div className="entry"><a href="/network" className="networklink">Trade</a><button className="dark" onClick={()=>go(!desk)}>{desk?<><HardHat/>Explore</>:<><LayoutDashboard/>Workspaces</>}</button></div></nav></header>
 {!desk?<><div className="hero"><div className="art"/><section><small><i/> Southern California</small>
 <h1>Find the work.<br/>Price &amp; Build it<span>.</span></h1>
 <p>Discover construction projects, organize your bids, and track every opportunity from first look to award.</p>
 <div className="actions"><a className="orange" href="#projects">Find Projects</a><button className="outline" onClick={()=>edit({})}><Plus/>New project</button></div></section></div>
 <section id="projects"><div className="callout"><div><strong>Trade network</strong><div>Find open bids, invite vendors and manage orders.</div></div><a className="dark" href="/network">View opportunities</a></div><div className="row"><h2>Featured projects</h2></div>
 <div className="cards">{examples.map((x,j)=>{let Icon=[Building2,Warehouse,School][j];let saved=rows.find(y=>y.name===x.name);return <button className="card" key={x.name} onClick={()=>edit(saved||x)}><div className="row"><Icon/><em>{x.trade}</em></div><h3>{x.name}</h3><div className="location"><MapPin/>{x.city}, CA</div><hr/><div className="row"><strong>${x.range}</strong>{saved?'In workspace':'Due '+date(x.due)}</div></button>})}</div></section>
 <section id="how">
 <h2>How it works</h2>
 <video autoPlay muted loop playsInline controls preload="auto" poster="/tutorial.jpg?v=4" aria-label="Review project details, price the job and update bid status" width="1280" height="720" src="/tutorial.mp4?v=4">
 <a href="/tutorial.mp4?v=4">Watch the tutorial</a>
 </video>
 </section>
 <section id="pricing"><h2>Pricing</h2><p>Free to start. For team access and a tailored quote, contact D&amp;J Stratagem.</p><a className="dark" href="mailto:hello@djstratageminc.com?subject=Team%20pricing">Request pricing</a></section></>:<section>
 <div className="row"><h2>My workspace</h2><button className="orange" onClick={()=>edit({})}><Plus/>New project</button></div>
 <div className="cards">{['Projects','Open bids','Won value'].map((k,j)=><div className="card" key={k}>{k}<h2>{j===0?rows.length:cash(rows.filter(x=>j===1?['Estimating','Submitted'].includes(x.stage):x.stage==='Won').reduce((s,x)=>s+Number(x.amount),0))}</h2></div>)}</div>
 <div className="actions"><a className="dark" href="/network">Trade network</a><a className="outline" href="/network?tab=Orders">Purchase orders</a><a href="/network?tab=Billing">Billing</a></div><div className="actions tools"><label><Search/><input placeholder="Search projects" value={q} onChange={e=>Q(e.target.value)}/></label><select aria-label="Filter status" value={filter} onChange={e=>F(e.target.value)}>{['All',...stages].map(s=><option key={s}>{s}</option>)}</select><button className="outline" onClick={report} disabled={!visible.length}><Download/>CSV</button></div>
 {status||(!visible.length?<p>{rows.length?'No matching projects.':'Add a project or explore featured projects to start your bid list.'}</p>:visible.map(x=><button key={x.id} className="line" onClick={()=>edit(x)}><strong>{x.name}</strong><div>{x.city} · {x.trade}</div><div>{date(x.due)}</div><em>{x.stage}</em>{x.amount?cash(+x.amount):'Unpriced'}</button>))}
 </section>}
 <dialog ref={ref} onClose={()=>I(null)}><button aria-label="Close" className="close" onClick={()=>ref.current?.close()}><X/></button>{item&&<form key={JSON.stringify(item)} onSubmit={e=>{e.preventDefault();save({...Object.fromEntries(new FormData(e.currentTarget)),id:item.id})}}>
 <h2>{item.range?'Project details':item.id?'Edit project':'New project'}</h2>{item.range&&<p>Estimated scope · ${item.range}</p>}
 <div className="fields">{Object.entries({name:'Project name',city:'City',trade:'Trade',due:'Bid deadline',amount:'Your bid ($)',vendor:'Vendor or client'}).map(([k,v])=><label key={k}>{v}<input name={k} required={['name','city','trade'].includes(k)} defaultValue={item[k]} maxLength={120} type={k==='due'?'date':k==='amount'?'number':'text'} min={k==='amount'?0:undefined} step={k==="amount"?"0.01":undefined}/></label>)}
 <label>Status<select name="stage" defaultValue={item.stage}>{stages.map(s=><option key={s}>{s}</option>)}</select></label><label>Scope and notes<textarea maxLength={2900} rows={4} name="notes" defaultValue={item.notes}/></label></div>
 {error&&<p role="alert">{error}</p>}<div className="actions"><button className="orange" disabled={busy}>{busy?'Saving…':item.id?'Save changes':'Save to workspace'}</button>{item.id&&<button type="button" disabled={busy} onClick={()=>del?save({id:item.id,remove:true}):Z(true)}>{del?'Confirm delete':'Delete'}</button>}</div></form>}</dialog>
 </>}
