import {FindProjects} from '../../ProjectActions'
import {productUrl, profileBuilderUrl} from '../../modules'

const steps=[
  ['Create Your Company Profile',<>Tell us what you build. Choose your trades, service area, and project size to preview <a href={profileBuilderUrl}>your opportunity profile</a>.</>],
  ['Discover Matched Opportunities',<><a href={productUrl('bidmatch')}>BidMatch</a> shows open projects that fit your trades and location, with the reason each project matches.</>],
  ['Manage Your Bid Pipeline',<>Track deadlines, contacts, and bid status in <a href={productUrl('bidtracker')}>BidTracker</a>. Keep plans and documents with each network project.</>],
  ['Win More Work',<>Introduce your company with MarketReach, follow up with leads in CRM, and use <a href={productUrl('analytics')}>Analytics</a> to see which bids you win.</>]
]

export default function HowItWorks(){
  return <section id="how-it-works" aria-labelledby="how-title">
    <div className="frame band">
      <h2 id="how-title">How It Works</h2>
      <ol role="list">
        {steps.map(([title,description],i)=><li key={title}>
          <span className="step" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
          <div><h3>{title}</h3>
            <p>{description}</p></div>
        </li>)}
      </ol>
      <FindProjects/>
    </div>
  </section>
}
