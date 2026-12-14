'use client'
import {useState, type ReactNode} from 'react'
import {Building2,Search,CalendarDays,Download,Mail,Plus,Printer,Copy,UserRound,Check,MapPin,BriefcaseBusiness,Megaphone,ChartNoAxesColumn,ContactRound,ScanSearch} from 'lucide-react'
import {finderLabel,productUrl,profileBuilderUrl,type ProductId} from '../../src/modules'
import {cash,date,localDay,matchReasons,stages,summary,profileText,type Listing,type ListingFeed,type Data,type Project,type Campaign,type Contact,type Profile} from '../../src/growth'

export type Editor= {kind:'project',value?:Partial<Project>} | {kind:'contact',value?:Partial<Contact>} | {kind:'profile',value?:Partial<Profile>} | {kind:'campaign',value?:Partial<Campaign>}
export type Context = {
  data:Data,rows:Project[],feed:ListingFeed|null,jobs:Listing[],edit:(item:Editor)=>void,
  visit:(id:ProductId)=>void,notify:(s:string)=>void,log:(campaign:Campaign)=>void,busy:boolean
}

function Empty({icon:Icon,heading,children}:{icon:typeof Search,heading:string,children:ReactNode}){
  return <div className="empty"><Icon size={28}/><h3>{heading}</h3>{children}</div>
}
function SearchBox({label,value,update}:{label:string,value:string,update:(q:string)=>void}){
  return <label className="query"><Search/><input aria-label={label} type="search" placeholder={label} value={value} onChange={e=>update(e.target.value)}/></label>
}

export function Finder({ctx,match}:{ctx:Context,match:boolean}){
  const {data,jobs,rows,feed,edit,visit}=ctx
  const [term,setTerm]=useState(''),[source,setSource]=useState('All sources')
  const preferences=data.opportunity||data.profile
  const selection=jobs.filter(j=>(!match||matchReasons(j,preferences).length)&&(source==='All sources'||j.source===source)
    &&[j.name,j.city,j.trade,j.notes,j.company].join(' ').toLowerCase().includes(term.trim().toLowerCase()))
  if(match&&!preferences)return <Empty icon={ScanSearch} heading="What work fits your company?">
    <p>Add your trades and the cities you serve. BidMatch will check them against open listings.</p>
    <a className="primary" href={profileBuilderUrl}>Build opportunity profile</a>
  </Empty>
  return <>
    {match&&preferences&&<div className="notice"><div><strong>{preferences.trades}</strong>
      <p>{preferences.areas||'All cities'} · Matches use trade keywords and listed cities.</p>
      {preferences.kind==='opportunity'?<p>{preferences.sector==='Both'?'Public and private':preferences.sector} · {preferences.size}. Check each listing for sector, value and qualifications.</p>:
        preferences.projectTypes&&<p>Preferred project types are highlighted when listed.</p>}</div>
      {preferences.kind==='opportunity'?<a className="secondary" href={profileBuilderUrl}>Edit opportunity profile</a>:
        <button className="secondary" onClick={()=>edit({kind:'profile',value:preferences})}>Edit preferences</button>}</div>}
    <div className="toolbar">
      <SearchBox label="Search titles, trades, cities or buyers" value={term} update={setTerm}/>
      <select aria-label="Project source" value={source} onChange={e=>setSource(e.target.value)}>{['All sources','Trade network','Invitation','Public works'].map(s=><option key={s}>{s}</option>)}</select>
    </div>
    <div className="caption"><strong>{selection.length} {match?'matching':'open'} {selection.length===1?'project':'projects'}</strong><span>By closing time · Local time</span></div>
    {!selection.length&&<Empty icon={Search} heading={term||source!=='All sources'?'No results for these filters':match?'No current matches':feed?'No open listings available':'Checking public works…'}>
      {term||source!=='All sources'?<button className="secondary" onClick={()=>{setTerm('');setSource('All sources')}}>Clear filters</button>:
        match?<button className="secondary" onClick={()=>visit('bidfinder')}>{finderLabel}</button>:<><p>Have an opportunity from another source?</p><button className="secondary" onClick={()=>edit({kind:'project'})}>Add it to BidTracker</button></>}
    </Empty>}
    {selection.map(j=>{
      const tracked=rows.find(r=>r.origin===j.key)
      return <article key={j.key} className="listing">
        <div className="eyeline">{j.source} · {j.company}</div>
        <h3>{j.name}</h3><div className="facts"><span><MapPin/>{j.city}</span>{j.trade&&<span><BriefcaseBusiness/>{j.trade}</span>}<span><CalendarDays/>{new Date(j.deadline).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})}</span></div>
        {match&&<div className="facts">{matchReasons(j,preferences).map(r=><span className="pill" key={r}><Check/>{r}</span>)}</div>}
        <p>{j.notes}</p>
        <div className="buttons">
          <button className="primary" onClick={()=>edit({kind:'project',value:tracked||{name:j.name,city:j.city,trade:j.trade,due:j.due,origin:j.key,notes:j.notes,vendor:j.company}})}>{tracked?'Edit in BidTracker':'Track project'}</button>
          <a className="secondary" href={j.href} target={j.source==='Public works'?'_blank':undefined} rel="noreferrer">{j.source==='Public works'?'View city notice':'Open network project'}</a>
        </div>
      </article>
    })}
    <div className="sheet sources"><h3>Project sources</h3>
      <p>{!data.firms.length?'Register a company to see trade network projects and private invitations.':'Network listings include open projects and invitations available to your companies.'}</p>
      <a href={data.firms.length?'/network':'/network?new=company'}>{data.firms.length?'Open trade network':'Register a company'}</a>
      <p>{!feed?'Checking Laguna Niguel…':feed.available?'Laguna Niguel listings are included when available.':'The Laguna Niguel feed is currently unavailable.'} Confirm deadlines and submit public bids on the agency website.</p>
      <div className="buttons"><a href="https://www.cityoflagunaniguel.org/Bids.aspx" target="_blank" rel="noreferrer">Laguna Niguel bid board</a><a href="https://ppmoe.dot.ca.gov/des/oe/weekly-ads/all-adv-projects.php" target="_blank" rel="noreferrer">Caltrans contracts</a></div>
    </div>
  </>
}

function downloadCSV(rows:Project[]){
  const keys=['name','city','trade','due','vendor','stage','amount'] as const
  const csv=[keys.join(','),...rows.map(x=>keys.map(k=>'"'+String(x[k]).replace(/^[\s=+@-]/,"'$&").replaceAll('"','""')+'"').join(','))].join('\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
  a.download='stratagem-bids.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

function Metrics({items}:{items:[string,string|number][]}){
  return <div className="metrics">{items.map(([label,value])=><div key={label}>{label}<strong>{value}</strong></div>)}</div>
}
export function Tracker({rows,edit,visit}:Context){
  const [term,setTerm]=useState(''),[filter,setFilter]=useState('All')
  const visible=rows.filter(x=>(filter==='All'||x.stage===filter)&&[x.name,x.city,x.trade,x.vendor].join(' ').toLowerCase().includes(term.trim().toLowerCase()))
  const stats=summary(rows)
  return <>
    <Metrics items={[[ 'Projects',rows.length],['Open bids',cash(stats.open)],['Won value',cash(stats.won)]]}/>
    <div className="toolbar"><SearchBox label="Search projects" value={term} update={setTerm}/>
      <select aria-label="Filter status" value={filter} onChange={e=>setFilter(e.target.value)}>{['All',...stages].map(s=><option key={s}>{s}</option>)}</select>
      <button className="secondary" onClick={()=>downloadCSV(visible)} disabled={!visible.length}><Download/>CSV</button>
    </div>
    {visible.length?<div className="table">
      <div className="bid headers"><span>Project</span><span>Trade</span><span>Bid deadline</span><span>Status</span><span>Bid amount</span></div>
      {visible.map(x=><button className="bid" key={x.id} onClick={()=>edit({kind:'project',value:x})}>
        <span><strong>{x.name}</strong><small>{x.city}</small></span><span>{x.trade}</span>
        <span>{date(x.due)}</span><span className="pill" data-stage={x.stage}>{x.stage}</span>
        <span>{x.amount?cash(+x.amount):'Unpriced'}</span></button>)}
    </div>:<Empty icon={BriefcaseBusiness} heading={rows.length?'No projects match this view':'Build your bid pipeline'}>
      {rows.length?<button className="secondary" onClick={()=>{setTerm('');setFilter('All')}}>Clear filters</button>:<>
        <p>Start with a listing, enter your own opportunity, or try a sample estimate.</p>
        <div className="buttons"><button className="primary" onClick={()=>visit('bidfinder')}>{finderLabel}</button><a className="secondary" href="/#projects">Try a sample</a></div>
      </>}
    </Empty>}
  </>
}

export function Analytics({rows,visit}:Context){
  const {groups,open,won,rate,decided}=summary(rows)
  const peak=Math.max(1,...groups.map(g=>g.total))
  const trades=[...new Set(rows.map(r=>r.trade))].map(trade=>({trade,...summary(rows.filter(r=>r.trade===trade))})).sort((a,b)=>b.won-a.won||b.open-a.open)
  return <>
    <Metrics items={[[ 'Open pipeline',cash(open)],['Won value',cash(won)],['Win rate',rate]]}/>
    <div className="sheet"><h3>Pipeline by stage</h3><p>Open pipeline includes estimating and submitted bids. Win rate uses {decided} decided {decided===1?'bid':'bids'} (won or lost).</p>
      {groups.map(g=><div key={g.stage} className="bar"><span>{g.stage} · {g.count}</span><div><div data-stage={g.stage} style={{width:(g.total*100/peak)+'%'}}/></div><strong>{cash(g.total)}</strong></div>)}
    </div>
    {trades.length?<div className="sheet"><h3>Performance by trade</h3>
      {trades.map(g=><div className="summary-line" key={g.trade}><strong>{g.trade}</strong><span>{cash(g.open)} open</span><span>{cash(g.won)} won</span><span>{g.decided?g.rate+' win rate':'No decided bids'}</span></div>)}
    </div>:<Empty icon={ChartNoAxesColumn} heading="Your results start in BidTracker"><button onClick={()=>visit('bidtracker')} className="secondary">Open BidTracker</button></Empty>}
  </>
}

export function Company({data,edit,notify,visit}:Context){
  const p=data.profile
  if(!p)return <Empty icon={Building2} heading="Create your digital contractor profile"><p>List the trades you cover and the cities you serve. Include your contact details to share with buyers.</p>
    <button className="primary" onClick={()=>edit({kind:'profile',value:data.opportunity?{trades:data.opportunity.trades,areas:data.opportunity.areas}:undefined})}>Create profile</button></Empty>
  return <>
    <article className="sheet profile"><div className="eyeline"><Building2/> Contractor profile</div><h2>{p.name}</h2>
      <div className="facts"><span><BriefcaseBusiness/>{p.trades}</span>{p.areas&&<span><MapPin/>{p.areas}</span>}</div>
      {p.projectTypes&&<div><strong>Project types</strong> · {p.projectTypes}</div>}
      {p.capacity&&<div><strong>Capacity</strong> · {p.capacity}</div>}
      {p.notes&&<p>{p.notes}</p>}<div className="facts">{p.email&&<span><Mail/>{p.email}</span>}{p.phone&&<span>{p.phone}</span>}</div>
    </article>
    <div className="buttons"><button className="primary" onClick={()=>visit('bidmatch')}>Find matches</button>
      <button className="secondary" onClick={()=>window.print()}><Printer/>Print or save PDF</button>
      <button className="secondary" onClick={()=>copyText(profileText(p),notify)}><Copy/>Copy profile</button></div>
    <p>This profile stays in your workspace until you share a copy. <a href="/network">Trade network</a> registration is separate.</p>
  </>
}
async function copyText(text:string,notify:Context['notify']){
  try{await navigator.clipboard.writeText(text);notify('Copied to clipboard.')}catch{notify('Select and copy the text manually. Clipboard access is unavailable.')}
}

const connected=(rows:Project[],p:Contact)=>rows.filter(r=>r.vendor&&[p.company,p.name].some(v=>v.trim().toLowerCase()===r.vendor.trim().toLowerCase()))
export function Contacts({data,edit,rows}:Context){
  const [q,search]=useState('')
  const list=data.contacts.filter(p=>[p.name,p.company,p.email,p.stage].join(' ').toLowerCase().includes(q.toLowerCase()))
    .sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))
  if(!data.contacts.length)return <Empty icon={ContactRound} heading="Keep your follow-ups in one place">
    <p>Save your first lead, client, or trade partner. A matching company or contact name links their bids here.</p>
    <button className="primary" onClick={()=>edit({kind:'contact'})}><Plus/>Add contact</button></Empty>
  return <>
    <div className="toolbar"><SearchBox label="Search names, companies or stages" value={q} update={search}/></div>
    {!list.length&&<p>No contacts match this search.</p>}
    {list.map(p=>{
      const bids=connected(rows,p)
      return <article key={p.id} className="sheet">
        <div className="split"><div><div className="eyeline"><UserRound/>{p.stage}</div><h3>{p.name}{p.company&&' · '+p.company}</h3></div>
          <button className="secondary" onClick={()=>edit({kind:'contact',value:p})}>Edit contact</button></div>
        <div className="facts">{p.email&&<span>{p.email}</span>}{p.phone&&<span>{p.phone}</span>}
          {p.due&&<span className={p.due<=localDay()?'alert':''}><CalendarDays/>{p.due<localDay()?'Overdue':'Follow up'} · {date(p.due)}</span>}</div>
        {p.notes&&<p>{p.notes}</p>}
        {bids.length>0&&<div className="buttons">{bids.map(r=><button className="text" key={r.id} onClick={()=>edit({kind:'project',value:r})}>{r.name} · {r.stage}</button>)}</div>}
        <div className="buttons"><button className="secondary" onClick={()=>edit({kind:'project',value:{vendor:p.company||p.name}})}>Add opportunity</button>
          <button className="secondary" onClick={()=>edit({kind:'campaign',value:{recipients:[p.id]}})}>Plan outreach</button></div>
      </article>
    })}
  </>
}

export function Reach({data,edit,busy,log,notify}:Context){
  if(!data.campaigns.length)return <Empty icon={Megaphone} heading="Plan your first outreach campaign"><p>Write an introduction, choose CRM contacts, and open personalized drafts in your email app. You control what gets sent.</p>
    <div className="buttons"><button className="primary" onClick={()=>edit({kind:'campaign'})}>Start a campaign</button><a className="secondary" href={productUrl('crm')}>Open CRM</a></div></Empty>
  return <>
    {data.campaigns.map(c=>{
      const people=data.contacts.filter(p=>c.recipients.includes(p.id))
      return <article className="sheet" key={c.id}>
        <div className="split"><div><div className="eyeline">{c.stage} · {people.filter(p=>c.reached.includes(p.id)).length} of {people.length} contacted</div><h3>{c.name}</h3></div>
          <button className="secondary" onClick={()=>edit({kind:'campaign',value:c})}>Edit campaign</button></div>
        <h4>{c.subject}</h4><p>{c.message}</p>
        <div className="buttons"><button className="text" onClick={()=>copyText(c.message,notify)}><Copy/>Copy message</button></div>
        {!people.length&&<p>Choose recipients in Edit campaign or <a href={productUrl('crm')}>add contacts in CRM</a>.</p>}
        {people.map(p=>{
          const done=c.reached.includes(p.id)
          const body='Hi '+p.name+',\n\n'+c.message
          return <div className="person" key={p.id}><strong>{p.name}</strong>
            {p.email?<a href={'mailto:'+encodeURIComponent(p.email).replace('%40','@')+'?subject='+encodeURIComponent(c.subject)+'&body='+encodeURIComponent(body)} className="secondary"><Mail/>Open draft</a>:<button className="text" onClick={()=>edit({kind:'contact',value:p})}>Add email</button>}
            <button className="secondary" aria-pressed={done} disabled={busy} onClick={()=>log({...c,recipients:people.map(x=>x.id),reached:people.filter(x=>x.id===p.id?!done:c.reached.includes(x.id)).map(x=>x.id)})}>{done?<><Check/>Contacted</>:'Mark contacted'}</button>
          </div>
        })}
      </article>
    })}
    <p>Open draft uses your email app. Send each message yourself, then mark the contact here.</p>
  </>
}
