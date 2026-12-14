import {ArrowUpRight, ArrowRight} from 'lucide-react'
import {pricing,contact} from '../../Brand'

const questions=[
  ['What can I do in my personal workspace?', 'Use BidFinder and BidMatch to find work, track your estimates in BidTracker, and review results in Analytics. Your Company Profile, CRM, and MarketReach help you plan outreach.'],
  ['How do I request bids from vendors?', 'Add a contractor company in the trade network. Select Post project, add a scope and deadline, then invite subcontractors or open the job to network vendors.'],
  ['Does MarketReach send email for me?', 'You choose a contact and open a draft in your email app. You review and send each message yourself.'],
  ['Can I revise a quote?', 'Vendors can update their price and terms before the request closes and the contractor awards the work.'],
  ['How do vendor invoices work?', 'The vendor can add a Stripe-hosted invoice link to an order. The contractor can open it and record a payment reference after paying. Team pricing is separate from vendor invoices.']
]

export default function Pricing(){
  return <section className="night band" id="pricing">
    <div className="frame">
      <div className="lead"><div className="kicker">Pricing</div><h2>Free to start. Team pricing by request.</h2></div>
      <div className="duo">
        <div className="plan">
          <h3>Personal workspace</h3><p>Find projects, manage your pipeline, and follow up with leads from one account.</p>
          <a className="btn" href="/workspace">Open workspace <ArrowRight size={16}/></a>
        </div>
        <div className="plan team">
          <h3>Team access</h3><p>Tell us about your trades, projects, and team size for a tailored quote.</p>
          <a className="btn orange" href={pricing}>Request pricing <ArrowUpRight size={16}/></a>
        </div>
      </div>
      <div id="faq" className="faq">
        <div><h3>Common questions</h3><a className="text-link" href={contact}>Contact D&amp;J <ArrowUpRight size={16}/></a></div>
        <div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    </div>
  </section>
}
