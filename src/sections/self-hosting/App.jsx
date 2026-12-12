"use client"
import { useState } from 'react'
import {ArrowRight, FileCheck2, Truck, PackageCheck, Check} from 'lucide-react'
import {Wordmark} from '../../Brand'

const stages=[
  [FileCheck2,'Ordered','Award the work','Choose the vendor, enter delivery instructions, and issue a printable purchase order.','Deliver to the loading dock on the west side of the building.'],
  [Truck,'Shipped','Share tracking details','The vendor marks the order shipped and adds a tracking reference.','Tracking reference DJ-0184. Deliver to the west loading dock.'],
  [PackageCheck,'Received','Confirm delivery','The contractor confirms receipt so both companies can see the updated order.','Delivery confirmed by the contractor at the west loading dock.']
]
export default function Orders() {
  const [stage,pick]=useState(0)
  return <section id="orders" className="night band">
    <div className="frame">
      <div className="split">
        <div><div className="kicker">Purchase orders</div><h2>What happens after the award?</h2></div>
        <div><p>Turn the winning quote into a purchase order with the agreed price, terms, and delivery instructions.</p>
          <a className="text-link" href="/network?tab=Orders">View orders <ArrowRight size={16}/></a>
        </div>
      </div>
      <div className="scene">
        <article className="pane">
          <div className="flexline"><Wordmark/><small>Sample order</small></div>
          <div className="flexline"><h3>Purchase order #0184</h3><span className="tag ok">{stages[stage][1]}</span></div>
          <div className="data">
            <div><small>Project</small>Westside Learning Center</div><div><small>Location</small>Santa Monica, CA</div>
            <div><small>Scope</small>Rooftop units and classroom ductwork</div><div><small>Order total</small>$158,400.00</div>
          </div>
          <div className="status" key={stage} aria-live="polite"><Check size={17}/>{stages[stage][4]}</div>
        </article>
      </div>
      <div className="trio">{stages.map(([Icon,label,title,copy],i)=>
        <button aria-pressed={stage===i} key={label} onClick={()=>pick(i)}><span><Icon size={20}/>{title}</span>{copy}</button>)}
      </div>
    </div>
  </section>
}
