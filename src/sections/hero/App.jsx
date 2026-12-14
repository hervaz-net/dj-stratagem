"use client"

import { useState } from 'react'
import { MapPin, Plus, PlayCircle, FolderOpen, ChartNoAxesColumn, CheckCheck, ChevronRight, Search } from 'lucide-react'
import { products, productUrl, positioning } from '../../modules'
import { Wordmark } from '../../Brand'
import { examples, photos } from '../../projects'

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
        {products.map(({icon:Icon,id,name})=><a href={productUrl(id)} key={id} className={id==='bidtracker'?'active':''}><Icon/>{name}</a>)}
        <div className="region"><MapPin/>Southern California</div>
      </aside>
      <div className="main-panel">
        <div className="flexline titlebar">
          <strong>BidTracker <span>Example</span></strong>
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
        <div className="eyebrow"><span>{positioning}</span></div>
        <div className="description">
          <h1>Software for contractors<br/> to find and win work<span>.</span></h1>
          <p>Find projects that fit your trade, track bids, and follow up with the people who award the work.</p>
        </div>
      </div>
      <div className="actions">
        <a className="cta primary" href={productUrl('bidfinder')}><Search size={16}/>Find projects</a>
        <a className="cta secondary" href="#walkthrough" onClick={onWatch}><PlayCircle size={17}/>Watch the demo</a>
      </div>
    </div>
    <Preview/>
  </section>
}
