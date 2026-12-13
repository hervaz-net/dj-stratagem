'use client'
import {useState,useEffect,type ReactNode} from 'react'
import {CalendarClock, ClipboardList, FilePlus2, Star, Plus, MessageCircleQuestion, UsersRound, Check, FileText, CircleCheck} from 'lucide-react'

export type Company = {id:string,name:string,role:string,mine:number}
type Job = {id:string,title:string,scope:string,city:string,trade:string,buyer:string,target:string,due:string,winner:string|null}
type Quote = {id:string,job:string,vendor:string,price:string,terms:string,stage:string}
type Review = {job:string,vendor:string,score:number,notes:string,at:string}
type Question = {id:string,job:string,author:string,vendor:string,question:string,at:string,answer:string|null,answered_at:string|null}
type Entry = {id:string,job:string,vendor:string,at:string,kind:string,body:string,author:string}
type NetworkData = {jobs:Job[],offers:Quote[],ratings:Review[],rfis:Question[],events:Entry[],invites:{job:string,vendor:string}[]}
type FormBuilder = (op:string,title:string,content:ReactNode,vendor?:string,after?:string)=>ReactNode
type Name = (id:string)=>string
const money=(value:string)=>Number(value).toLocaleString('en-US',{style:'currency',currency:'USD'})
const when=(value:string)=>new Date(value).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})
const day=86400000

function useClock(){
  const [now,setNow]=useState(()=>Date.now())
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),15000);return ()=>clearInterval(t)},[])
  return now
}

function Deadline({job,now}:{job:Job,now:number}){
  const left=Date.parse(job.due)-now
  if(job.winner)return <span className="gc-status won"><CircleCheck/> Awarded</span>
  return <span className={'gc-status '+(left<=0?'closed':left<=day*7?'urgent':'')}>
    {left<=0?'Closed':left<3600000?'Due within 1 hour':left<=day?'Due in '+Math.ceil(left/3600000)+'h':left<=7*day?'Due in '+Math.ceil(left/day)+' days':'Open'}
  </span>
}

export function VendorList({vendors,invited=[],ratings=[]}:{vendors:Company[],invited?:string[],ratings?:Review[]}){
  const eligible=vendors.filter(c=>!invited.includes(c.id))
  return <fieldset className="gc-recipients">
    <legend>Subcontractors</legend>
    {eligible.length===0 && <p>{vendors.length?'All available subcontractors have been invited.':'No vendor companies are registered yet. Add a vendor company from the Company menu.'}</p>}
    {eligible.map(c=><label key={c.id}>
      <input type="checkbox" name="target" value={c.id}/>
      <span>{c.name} <b>· {c.id.slice(0,6)}</b></span>
      <RatingSummary ratings={ratings} vendor={c.id} compact/>
    </label>)}
  </fieldset>
}

export function Audience({vendors,ratings}:{vendors:Company[],ratings:Review[]}){
  const [closed,setClosed]=useState(false)
  return <>
    <label>Who can bid?
      <select name="audience" value={closed?'private':'network'} onChange={e=>setClosed(e.target.value==='private')}>
        <option value="network">All network vendors</option>
        <option value="private">Invited subcontractors only</option>
      </select>
    </label>
    {closed && <VendorList vendors={vendors} ratings={ratings}/>}
    <b>{closed?'Select one or more registered vendors. Invitations appear in their network accounts. No email is sent.':'Network companies can see this project. Each bid is visible only to you and its bidder.'}</b>
  </>
}

function RatingSummary({ratings,vendor,compact=false}:{ratings:Review[],vendor:string,compact?:boolean}){
  const history=ratings.filter(r=>r.vendor===vendor)
  if(!history.length)return compact?null:<>No ratings yet</>
  return <span className="gc-score"><Star/>{(history.reduce((total,r)=>total+r.score,0)/history.length).toFixed(1)} / 5 · {history.length} {history.length===1?'job':'jobs'}</span>
}

export function Projects({data,firm,open,post,name}:{data:NetworkData,firm:string,open:(id:string)=>void,post:()=>void,name:Name}){
  const [filter,setFilter]=useState('All projects'),[query,setQuery]=useState('')
  const now=useClock()
  const jobs=data.jobs.filter(j=>j.buyer===firm).sort((a,b)=>Number(!!a.winner)-Number(!!b.winner)||Date.parse(a.due)-Date.parse(b.due))
  const active=(j:Job)=>!j.winner && Date.parse(j.due)>now
  const pending=(j:Job)=>data.rfis.filter(q=>q.job===j.id&&!q.answer).length
  const filters:Record<string,(j:Job)=>boolean>={
    'All projects':()=>true,
    'Due in 7 days':j=>active(j)&&Date.parse(j.due)<=now+7*day,
    'Open RFIs':j=>pending(j)>0,
    'Closed':j=>!j.winner&&!active(j),
    'Awarded':j=>!!j.winner
  }
  const list=jobs.filter(j=>filters[filter](j)&&[j.title,j.trade,j.city,j.winner?name(j.winner):''].join(' ').toLowerCase().includes(query.toLowerCase()))
  return <div className="gc-dashboard">
    <div className="row"><h2>General contractor projects</h2><button className="orange" onClick={post}><Plus/>Post project</button></div>
    <div className="gc-filters">{Object.entries(filters).map(([key,fn])=><button key={key} aria-pressed={key===filter} onClick={()=>setFilter(key)}>{key} <span>{jobs.filter(fn).length}</span></button>)}</div>
    {!jobs.length?<article className="panel gc-empty"><FilePlus2/><h3>Post your first project</h3><p>Set a deadline, describe the scope, and open bidding to the network or invite selected subcontractors.</p><button className="dark" onClick={post}>Create a bid request</button></article>:<>
      <div className="gc-search"><input type="search" aria-label="Search your projects" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects, trades, cities or awarded vendors"/><b>Sorted by bid deadline · Local time</b></div>
      {!list.length&&<p>No projects match this view.</p>}
      {list.map(j=>{
        const quotes=data.offers.filter(o=>o.job===j.id)
        const changes=data.events.filter(e=>e.job===j.id&&e.kind==='addendum')
        return <button className="gc-project" key={j.id} onClick={()=>open(j.id)}>
          <span><strong>{j.title}</strong><b>{j.trade} · {j.city} · {j.target?'Private':'Network'}</b></span>
          <span><CalendarClock/> {when(j.due)}<b>{quotes.length} {quotes.length===1?'bid':'bids'} · {pending(j)} open {pending(j)===1?'RFI':'RFIs'} · {changes.length} {changes.length===1?'addendum':'addenda'}</b></span>
          <Deadline job={j} now={now}/>
        </button>
      })}
    </>}
    {data.ratings.length>0&&<details className="panel gc-history"><summary>Vendor performance ratings · {data.ratings.length}</summary>
      <p>Only your company can see these reviews.</p>
      {data.ratings.map(r=><button key={r.job} onClick={()=>open(r.job)}><strong>{name(r.vendor)}</strong><span className="gc-score"><Star/> {r.score} / 5</span><b>{jobs.find(j=>j.id===r.job)?.title} · {when(r.at)}</b>{r.notes&&<span>{r.notes}</span>}</button>)}
    </details>}
  </div>
}

function Compare({bids,job,ratings,name,form}:{bids:Quote[],job:Job,ratings:Review[],name:Name,form:FormBuilder}){
  const [selected,pick]=useState('')
  const rows=[...bids].sort((a,b)=>Number(a.price)-Number(b.price))
  const choice=rows.find(o=>o.id===selected)
  if(!rows.length)return <article className="panel gc-empty"><ClipboardList/><h3>No bids yet</h3><p>Submitted prices, terms, and performance ratings will appear side by side here.</p></article>
  return <article className="panel">
    <h3>Compare bids side by side</h3>
    <p>Sorted by total price. Review exclusions and past performance before awarding the contract.</p>
    <div className="gc-compare" tabIndex={0} role="region" aria-label="Bid comparison. Scroll horizontally to view all bids.">
      <table>
        <thead><tr><th scope="col">Bidder</th>{rows.map(o=><th scope="col" key={o.id}>{name(o.vendor)}<b>{o.vendor.slice(0,6)}</b></th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Total bid</th>{rows.map(o=><td key={o.id}><strong>{money(o.price)}</strong></td>)}</tr>
          <tr><th scope="row">Above lowest</th>{rows.map(o=><td key={o.id}>{+o.price===+rows[0].price?'Lowest price':'+'+money(String(+o.price-Number(rows[0].price)))}</td>)}</tr>
          <tr><th scope="row">Terms and exclusions</th>{rows.map(o=><td key={o.id}>{o.terms}</td>)}</tr>
          <tr><th scope="row">Your ratings</th>{rows.map(o=><td key={o.id}><RatingSummary vendor={o.vendor} ratings={ratings}/></td>)}</tr>
          <tr><th scope="row">Award</th>{rows.map(o=><td key={o.id}>{job.winner?(job.winner===o.vendor?'Awarded':'Declined'):<button className={o.id===selected?'dark':'outline'} aria-pressed={o.id===selected} onClick={()=>pick(o.id===selected?'':o.id)}>{o.id===selected?<><Check/> Selected</>:'Review award'}</button>}</td>)}</tr>
        </tbody>
      </table>
    </div>
    {choice&&!job.winner&&<div className="gc-confirm" key={choice.id}>
      <h3>Award to {name(choice.vendor)}</h3><p>{money(choice.price)} · {choice.terms}</p>
      {form('award','Award contract and issue PO',<>
        <input type="hidden" name="bidPrice" value={choice.price}/><input type="hidden" name="bidTerms" value={choice.terms}/>
        <label>Contract reference (optional)<input name="reference" maxLength={100} placeholder="Defaults to the order number"/></label>
        <label>Delivery address and required date, or work schedule<textarea name="delivery" required maxLength={3000} rows={3}/></label>
        <label className="confirm"><input type="checkbox" required/>Confirm this subcontractor and close bidding. This records the award and issues a purchase order.</label>
      </>,choice.vendor,'Contract awarded. Purchase order issued.')}
    </div>}
  </article>
}

function Review({job,rating,name,form}:{job:Job,rating?:Review,name:Name,form:FormBuilder}){
  return <article className="panel" key={rating?.at||'new'}><h3>Vendor performance rating</h3>
    <p>Rate {name(job.winner!)} on this project. Only your company can see the score and notes.</p>
    {form('rate',rating?'Update rating':'Save rating',<>
      <fieldset className="gc-rating"><legend>Performance out of 5</legend>
        {[1,2,3,4,5].map(i=><label key={i}><input required type="radio" name="score" value={i} defaultChecked={rating?.score===i}/><span><Star/>{i}</span></label>)}
      </fieldset>
      <label>Performance notes (optional)<textarea rows={3} maxLength={3000} name="notes" defaultValue={rating?.notes} placeholder="Quality of work, communication and schedule"/></label>
    </>,job.winner!,'Private performance rating saved.')}
  </article>
}

type ProjectProps={
  job:Job,firm:string,data:NetworkData,vendors:Company[],name:Name,form:FormBuilder,
  start:string,observer?:boolean,orderPanel:ReactNode,bidPanel:ReactNode,messages:ReactNode
}

export function ProjectRoom({job,firm,data,vendors,name,form,start,observer=false,orderPanel,bidPanel,messages}:ProjectProps){
  const own=job.buyer===firm, now=useClock()
  const bids=data.offers.filter(o=>o.job===job.id)
  const questions=data.rfis.filter(q=>q.job===job.id)
  const outstanding=questions.filter(q=>!q.answer)
  const updates=data.events.filter(e=>e.job===job.id&&e.kind==='addendum')

  const invited=[...new Set([job.target,...data.invites.filter(i=>i.job===job.id).map(i=>i.vendor)].filter(Boolean))]
  const eligible=vendors.filter(c=>!job.target||invited.includes(c.id))
  const bidTab=own?'Compare bids':'My bid'
  const [area,show]=useState(start==='Orders'&&orderPanel?'Contract':start==='Bids'?bidTab:'Overview')
  const [previousWinner,remember]=useState(job.winner)
  useEffect(()=>{if(job.winner&&!previousWinner&&orderPanel)show('Contract');remember(job.winner)},[job.winner,previousWinner,orderPanel])
  const areas=[['Overview',0],...(observer?[]:[[bidTab,bids.length],['RFIs',outstanding.length]]),['Addenda',updates.length],['Messages & files',0],...(orderPanel?[['Contract',0]]:[])] as [string,number][]
  const canInvite=own&&!job.winner&&Date.parse(job.due)>now
  return <div className="gc-room">
    <div className="row"><h2>{job.title}</h2><Deadline job={job} now={now}/></div>
    <p>{name(job.buyer)} · {job.city} · {job.trade}</p>
    <div className="gc-tools">{areas.map(([label,count])=><button key={label} aria-pressed={area===label} onClick={()=>show(label)}>{label}{count>0&&<span>{count}</span>}</button>)}</div>
    {area==='Overview'&&<div className="gc-overview">
      <article className="panel">
        <small>{job.target?'Invite only':'Network request'}</small><h3>Scope of work</h3><p>{job.scope}</p>
        <div className="gc-date"><CalendarClock/>Bid deadline · {when(job.due)}</div>
        <div className="gc-links">
          {!observer&&<button onClick={()=>show('RFIs')}><MessageCircleQuestion/>{outstanding.length} open {outstanding.length===1?'RFI':'RFIs'}</button>}
          <button onClick={()=>show('Addenda')}><FileText/>{updates.length} {updates.length===1?'addendum':'addenda'}</button>
        </div>
        {!observer&&<button className="dark" onClick={()=>show(orderPanel?'Contract':bidTab)}>{orderPanel?'View contract':own?'Compare bids ('+bids.length+')':bids.length?'Review my bid':'View bidding'}</button>}
      </article>
      {own?<article className="panel">
        <h3><UsersRound/> Subcontractors</h3>
        <p>{invited.length?invited.map(name).join(', '):'No direct invitations yet.'}</p>
        {canInvite&&<><p>{job.target?'Only invited companies can bid.':'This project stays open to all network vendors.'} Invitations appear in the app.</p>
          {vendors.some(c=>!invited.includes(c.id))?form('invite','Invite subcontractors',<VendorList vendors={vendors} invited={invited} ratings={data.ratings}/>,'','Invitations sent in the network.'):
          <b>{vendors.length?'All available subcontractors have been invited.':'Register a vendor company to make it available for invitations.'}</b>}</>}
      </article>:observer?<article className="panel"><h3>Viewing a network project</h3><p>Switch to a subcontractor or vendor company to bid, ask a question, or send a message.</p></article>:<article className="panel"><h3>Project updates</h3><p>Read the addenda for changes to the scope and deadline, or ask the contractor a private question.</p><button className="outline" onClick={()=>show('RFIs')}>View RFIs</button></article>}
    </div>}
    {area===bidTab&&(own?<Compare bids={bids} job={job} ratings={data.ratings} name={name} form={form}/>:<>
      {!!updates.length&&<button className="gc-alert" onClick={()=>show('Addenda')}>Review {updates.length} {updates.length===1?'addendum':'addenda'} before bidding</button>}
      {!job.winner&&Date.parse(job.due)>now&&bidPanel}
      <article className="panel"><h3>Bid status</h3>{!bids.length&&<p>{job.winner?'Contract awarded':Date.parse(job.due)<=now?'Bidding closed.':'No bid submitted yet.'}</p>}
        {bids.map(o=><div key={o.id}><strong>{money(o.price)}</strong><p>{o.terms}</p><em>{job.winner&&job.winner!==o.vendor?'Declined':o.stage}</em></div>)}
      </article>
    </>)}
    {area==='RFIs'&&<div className="gc-overview">
      <article className="panel"><h3>Requests for information</h3>
        {!questions.length&&<p>No questions yet.</p>}
        {questions.map(q=><div className="gc-record" key={q.id}><strong>RFI · {name(q.author)}</strong>
          <b>{when(q.at)} · {q.answer?'Answered':'Open'} · To {name(q.author===job.buyer?q.vendor:job.buyer)}</b><p>{q.question}</p>
          {q.answer?<div className="gc-answer"><b>{name(q.author===job.buyer?q.vendor:job.buyer)} · {when(q.answered_at!)}</b><p>{q.answer}</p></div>:q.author!==firm?
            form('answer','Answer RFI',<><input type="hidden" name="rfi" value={q.id}/><label>Response<textarea required name="answer" rows={3} maxLength={3000}/></label></>,q.vendor,'RFI answered.'):
            <b>Waiting for a response</b>}
        </div>)}
      </article>
      <article className="panel"><h3>New RFI</h3><p>Questions and answers are private to the two companies.</p>
        {own&&!eligible.length?<b>There are no eligible subcontractors yet.</b>:form('rfi','Send RFI',<>
          {own&&<label>Subcontractor<select required name="recipient" defaultValue=""><option value="" disabled>Choose a company</option>{eligible.map(c=><option key={c.id} value={c.id}>{c.name} · {c.id.slice(0,6)}</option>)}</select></label>}
          <label>Question<textarea name="question" required rows={4} maxLength={3000}/></label>
        </>,own?'':firm,'RFI sent.')}
      </article>
    </div>}
    {area==='Addenda'&&<div className="gc-overview">
      <article className="panel"><h3>Project addenda</h3><p>Current deadline · {when(job.due)}</p>
        {!updates.length&&<b>No changes published.</b>}
        {updates.map((e,i)=>{
          const update=JSON.parse(e.body)
          return <div key={e.id} className="gc-record"><strong>Addendum {i+1}</strong><b>{when(e.at)} · {name(e.author)}</b><p>{update.text}</p>
            {update.due&&<div className="gc-answer">Deadline changed from {when(update.previousDue)} to {when(update.due)}.</div>}
          </div>
        }).reverse()}
      </article>
      {own&&!job.winner&&<article className="panel"><h3>Publish an addendum</h3><p>Everyone with project access will see this change. Published versions stay in the project history.</p>
        {form('addendum','Publish addendum',<>
          <label>Scope change or clarification<textarea required name="body" rows={4} maxLength={3000}/></label>
          <label>New deadline in your local time (optional)<input type="datetime-local" name="due"/></label>
        </>,'','Addendum published.')}
      </article>}
    </div>}
    {area==='Messages & files'&&messages}
    {area==='Contract'&&orderPanel&&<div className="gc-overview"><div>
      {orderPanel}
      </div>{own&&<Review name={name} form={form} job={job} rating={data.ratings.find(r=>r.job===job.id)}/>}</div>}
  </div>
}
