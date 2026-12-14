"use client"
import {useState} from 'react'
import {Search,MapPin,Check,Building2,Mail,CalendarDays} from 'lucide-react'
import {FindProjects} from '../../ProjectActions'
import {products, productUrl} from '../../modules'
import {examples, photos} from '../../projects'

function Example({id}){
  if(id==='analytics')return <>
    <div className="flexline"><strong>Bid pipeline</strong><span className="tag ok">1 win</span></div>
    {[['Estimating','$312,500',60],['Submitted','$185,000',35],['Won','$525,000',100]].map(([stage,value,size])=>
      <div className="measure" key={stage}><div className="flexline">{stage}<b>{value}</b></div><div><i style={{width:size+'%'}}/></div></div>)}
  </>
  if(id==='crm')return <>
    <div className="flexline"><strong>Follow-ups</strong><CalendarDays/></div>
    {['Confirm walkthrough','Check bid decision','Send capabilities'].map((text,i)=><div className="item" key={text}>
      <div className="initials">{['JS','DL','MT'][i]}</div><div>{['Jordan S.','Devon L.','Morgan T.'][i]}<small>{text}</small></div><span>{['Today','Fri','Mon'][i]}</span></div>)}
  </>
  if(id==='marketreach')return <>
    <div className="flexline"><strong>Estimator introductions</strong><span className="tag cool">Draft</span></div>
    <div className="letter"><Mail/> 3 contacts from CRM</div>
    <b>Electrical support for your next build</b>
    <p>We handle commercial lighting and panel upgrades across Pasadena. Could you add us to your electrical bid list?</p>
  </>
  if(id==='profile')return <>
    <div className="flexline"><div className="initials"><Building2/></div><span>Company Profile</span></div>
    <h4>Foothill Electric</h4>
    <small><MapPin/> Pasadena &amp; Glendale, CA</small>
    <p>Commercial lighting, panel upgrades, and tenant improvements.</p>
    <span className="tag cool">Electrical</span>
  </>
  if(id==='bidmatch')return <>
    <div className="flexline"><strong>Project match</strong><span className="tag ok">Trade + area</span></div>
    <div className="item"><img src={photos[0]} alt=""/><div>{examples[0].name}<small>Pasadena, CA</small></div></div>
    <p><Check/> Electrical work</p><p><Check/> Inside your service area</p>
  </>
  return <>
    <div className="flexline"><strong>{id==='bidfinder'?'Project search':'Your opportunities'}</strong>{id==='bidfinder'?<Search/>:<span>3 bids</span>}</div>
    {examples.map((x,i)=><div key={x.name} className="item">
      <img src={photos[i]} alt="" loading="lazy"/><div>{x.name}<small>{x.city} · {x.trade}</small></div>
      {id==='bidtracker'&&<span className={'tag '+['','ok','cool'][i]}>{['Estimating','Won','Saved'][i]}</span>}
    </div>)}
  </>
}

export default function Platform(){
  const [active,select]=useState(products[0])
  return <section id="platform" className="frame band">
    <div className="lead"><div className="kicker">The D&amp;J Stratagem platform</div>
      <h2>Seven tools for growing your contracting business.</h2></div>
    <div className="showcase">
      <div className="choices" role="group" aria-label="Product modules">
        {products.map(p=><button type="button" key={p.id} aria-pressed={active.id===p.id} aria-controls="module-example" onClick={()=>select(p)}>
          <p.icon size={20}/><span>{p.name}<small>{p.task}</small></span></button>)}
      </div>
      <div className="demo" id="module-example" aria-live="polite">
        <div className="description"><h3>{active.title}</h3><p>{active.copy}</p>
          {active.id==='bidfinder'?<FindProjects/>:<a href={productUrl(active.id)} className="text-link">Open {active.name}</a>}
        </div>
        <figure key={active.id}><figcaption>{active.name} example</figcaption>
          <div className="pane"><Example id={active.id}/></div>
        </figure>
      </div>
    </div>
  </section>
}
