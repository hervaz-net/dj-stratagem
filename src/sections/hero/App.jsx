"use client"

import { useState } from 'react'
import { ArrowRight, ChevronRight, MapPin, Plus, PlayCircle, LayoutDashboard, ClipboardCheck, Building2, Mail, Truck, CircleDollarSign, FolderOpen, ChartNoAxesColumn, CheckCheck } from 'lucide-react'
import { Wordmark } from '../../Brand'
import { examples, photos } from '../../projects'

const shortcuts = [
  [LayoutDashboard,'Workspace','/workspace'],
  [Building2,'Opportunities','/network'],
  [Mail,'Invitations','/network?tab=Invitations'],
  [ClipboardCheck,'Bids','/network?tab=Bids'],
  [Truck,'Orders','/network?tab=Orders'],
  [CircleDollarSign,'Billing','/network?tab=Billing']
]
const stats = [
  [FolderOpen, 'Projects', '3'],
  [ChartNoAxesColumn,'Open bids','$312,500'],
  [CheckCheck,'Won value','$525,000']
]
const bids = [['Estimating','$312,500',''],['Won','$525,000','ok'],['Saved','Unpriced','cool']]

function Preview() {
  const [filter,setFilter] = useState('All projects')
  return <div className="hero-media" aria-label="Example workspace">
    <div className="board">
      <aside>
        <Wordmark/>
        {shortcuts.map(([Icon,title,url])=><a href={url} key={title}><Icon/>{title}</a>)}
        <div className="region"><MapPin/>Southern California</div>
      </aside>
      <div className="main-panel">
        <div className="flexline titlebar">
          <strong>My workspace <span>Example</span></strong>
          <a href="/workspace?project=new"><Plus/>New project</a>
        </div>
        <div className="totals">
          {stats.map(([Icon,name,value])=><div key={name}><span><Icon/>{name}</span><b>{value}</b></div>)}
        </div>
        <div className="controls">{['All projects','Estimating','Won','Saved'].map(f=>
          <button aria-pressed={filter===f} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
        <div className="project-row labels"><span>Project</span><span>Trade</span><span>Bid deadline</span><span>Status</span><span>Bid amount</span></div>
        {examples.map((item,i)=>{
          const [stage,price,tone]=bids[i]
          if (filter!=='All projects' && filter!==stage) return null
          return <a className="project-row entry" href={'/workspace?project='+(i+1)} key={item.name}>
            <span className="project"><img alt="" src={photos[i]}/><span>{item.name}<small>{item.city}, CA</small></span></span>
            <span>{item.trade}</span>
            <span>{new Date(item.due+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</span>
            <span><span className={'tag '+tone}>{stage}</span></span>
            <span>{price}</span><ChevronRight/>
          </a>
        })}
      </div>
    </div>
  </div>
}

export default function Hero({onWatch}) {
  return <section id="hero" className="hero-container">
    <div className="hero-copy">
      <div className="hero-text">
        <div className="eyebrow"><MapPin size={16}/><span>Southern California</span></div>
        <div className="description">
          <h1>Construction bidding and procurement<br/> in one workspace<span>.</span></h1>
          <p>Find projects, compare vendor quotes, and track purchase orders from the first bid request to the final delivery.</p>
        </div>
      </div>
      <div className="actions">
        <a className="cta primary" href="/network">Find projects <ArrowRight size={16}/></a>
        <a className="cta secondary" href="#walkthrough" onClick={onWatch}><PlayCircle size={17}/>Watch the demo</a>
      </div>
    </div>
    <Preview/>
  </section>
}
