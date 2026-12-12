import { ArrowRight, Truck, PackageCheck, FileCheck2, Signal, BatteryFull, Wifi } from 'lucide-react'
import {Wordmark} from '../../Brand'

export default function MobileWorkspace(){
  return <section id="field" className="night">
    <div className="frame duo">
      <div className="content">
        <div className="kicker">In the field</div><h2>Check the order from the jobsite.</h2>
        <p>Open D&amp;J Stratagem in your phone’s browser to look up the delivery location, share a tracking number, or confirm a shipment arrived.</p>
        <div className="action-row"><a className="btn" href="/network?tab=Orders">Open orders <ArrowRight size={16}/></a></div>
      </div>
      <div className="device" aria-hidden="true">
        <div className="phone">
          <div className="flexline bar"><span>9:41</span><span><Signal size={14}/> <Wifi size={14}/> <BatteryFull size={16}/></span></div>
          <Wordmark/>
          <img alt="" src="/brand/school.jpg" loading="lazy"/>
          <small>Purchase order #0184</small>
          <h3>Westside Learning Center</h3><p>Santa Monica, CA</p>
          <div className="track"><FileCheck2/>Order issued</div>
          <div className="track current"><Truck/>Shipped</div>
          <div className="track"><PackageCheck/>Awaiting receipt</div>
        </div>
      </div>
    </div>
  </section>
}
