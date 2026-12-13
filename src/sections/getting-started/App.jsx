import {Building2, FilePenLine, ClipboardCheck, FolderPlus, UserRoundPlus, Columns3, MessagesSquare, CalendarClock, FileCheck2, Star} from "lucide-react"

const features=[
  [FolderPlus,'Post projects','Set the scope, trade, location, and closing time.'],
  [UserRoundPlus,'Invite subcontractors','Choose registered companies for a private bid request, or open the project to the network.'],
  [Columns3,'Compare bids side by side','Line up prices, exclusions, and past performance for each bidder.'],
  [MessagesSquare,'Manage RFIs and addenda','Answer questions privately and publish scope changes to everyone on the project.'],
  [CalendarClock,'Track deadlines','See which bids close in the next seven days and update the deadline with an addendum.'],
  [FileCheck2,'Award contracts','Confirm your selection, record a contract reference, and issue a purchase order.'],
  [Star,'Vendor performance ratings','Record private scores and notes to guide your next award.']
]

const steps=[
  [Building2,'Set up your company','Add your company name and choose a contractor or vendor profile.','Add a company','/network?new=company'],
  [FilePenLine,'Request a quote','Post a project and choose which subcontractors can bid.','Open contractor projects','/network?tab=Projects'],
  [ClipboardCheck,'Respond with a bid','As a vendor, review the request and send your price and terms before the deadline.','View invitations','/network?tab=Invitations']
]
export default function GettingStarted(){
  return <section className="frame band">
    <div id="general-contractors" className="contractors">
      <div className="cover">
        <img src="/brand/team.jpg" alt="" loading="lazy"/>
        <div>
          <h2>For General Contractors</h2>
          <p>Run a bid from the first invitation through the contract award.</p>
          <a className="btn orange" href="/network?tab=Projects">Open contractor projects</a>
        </div>
      </div>
      <div className="capabilities">{features.map(([Icon,label,description])=>
        <details key={label} name="contractor-tools">
          <summary><Icon size={20}/>{label}</summary>
          <p>{description}</p>
        </details>)}</div>
    </div>
    <div id="workflow">
    <div className="lead"><div className="kicker">Trade network</div><h2>How contractors and vendors work together.</h2></div>
    <div className="trio">{steps.map(([Icon,title,copy,link,href])=>
      <div key={title}><div className="waypoint"><Icon size={23}/></div><h3>{title}</h3><p>{copy}</p>
        <a href={href} className="text-link">{link}</a>
      </div>)}
    </div>
    </div>
  </section>
}
