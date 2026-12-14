import {ArrowRight} from 'lucide-react'

export default function ClosingCallToAction(){
  return <section id="cta">
    <div className="container content">
      <h2><span>Find your next project with BidFinder.</span></h2>
      <div className="actions">
        <a className="cta-link primary" href="/workspace?module=bidfinder">Find projects</a>
        <a className="cta-link secondary" href="/workspace?module=bidtracker">Open BidTracker</a>
      </div>
    </div>
  </section>
}
