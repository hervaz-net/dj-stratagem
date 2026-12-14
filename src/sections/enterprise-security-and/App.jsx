import {UserRound, LockKeyhole, UsersRound, Mail, Building2, Handshake} from 'lucide-react'

const levels=[
  [UserRound,LockKeyhole,'Personal workspace','Your CRM, profile, campaigns, and bid tracker stay private to your account. Saving a price here doesn’t send a bid.'],
  [Building2,Mail,'Direct invitations','Choose the subcontractors who can see a private request. Each company’s bid and RFIs stay between that company and the contractor.'],
  [UsersRound,Handshake,'Network requests','Open the request to network vendors. The contractor can review all quotes, and each vendor sees only their own.']
]
export default function Visibility(){
  return <section className="frame band" id="access">
    <div className="split">
      <div><div className="kicker">Access and sharing</div><h2>Who can see your work?</h2></div>
      <p>Keep an early estimate to yourself, ask a specific vendor for pricing, or open the job to the trade network.</p>
    </div>
    <div className="trio">{levels.map(([Icon,Badge,title,copy])=>
      <div key={title}>
        <div className="paper graphic" aria-hidden="true"><div><Icon size={50} strokeWidth={1.25}/><span><Badge size={19}/></span></div></div>
        <h3>{title}</h3><p>{copy}</p>
      </div>)}
    </div>
  </section>
}
