"use client"

import { useState } from 'react'
import { MapPin, Plus, FolderOpen, ChartNoAxesColumn, CheckCheck, ChevronRight, Search, ShieldCheck } from 'lucide-react'
import { products, productUrl, positioning } from '../../modules'
import ProjectActions from '../../ProjectActions'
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

export default function Hero() {
  return <section id="hero" className="hero-container">
    <div className="hero-copy">
      <div className="hero-text">
        <div className="eyebrow"><ShieldCheck aria-hidden="true"/><span>{positioning}</span></div>
        <div className="description">
          <h1>Start with the right<br/> construction opportunity<span>.</span></h1>
          <p>Discover projects that fit your trade and service area, then take them from first look to awarded work in one workspace.</p>
        </div>
      </div>
      <form className="opportunity-search" action="/opportunity-profile" method="get">
        <label htmlFor="hero-search">What work are you looking for?</label>
        <div className="search-field">
          <Search aria-hidden="true"/>
          <input id="hero-search" name="q" type="search" placeholder="Trade, project type, service, or keyword" />
          <button type="submit">Find opportunities</button>
        </div>
        <div className="search-notes">
          <span><MapPin aria-hidden="true"/> Match by trade and coverage area</span>
          <span>Popular: <a href="/opportunity-profile?trade=concrete">Concrete</a>, <a href="/opportunity-profile?trade=electrical">Electrical</a>, <a href="/opportunity-profile?trade=mechanical">Mechanical</a></span>
        </div>
      </form>
      <ProjectActions/>
    </div>
    <Preview/>
  </section>
}
