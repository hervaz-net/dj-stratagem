import {ArrowRight, Building2, FilePenLine, ClipboardCheck} from "lucide-react"

const steps=[
  [Building2,'Set up your company','Add your company name and choose a contractor or vendor profile.','Add a company','/network?new=company'],
  [FilePenLine,'Request a quote','As a contractor, describe the work, set a closing time, and choose who can bid.','Open the trade network','/network'],
  [ClipboardCheck,'Respond with a bid','As a vendor, review the request and send your price and terms before the deadline.','View invitations','/network?tab=Invitations']
]
export default function GettingStarted(){
  return <section id="workflow" className="frame band">
    <div className="lead"><div className="kicker">Trade network</div><h2>How contractors and vendors work together.</h2></div>
    <div className="trio">{steps.map(([Icon,title,copy,link,href])=>
      <div key={title}><div className="waypoint"><Icon size={23}/></div><h3>{title}</h3><p>{copy}</p>
        <a href={href} className="text-link">{link}<ArrowRight size={16}/></a>
      </div>)}
    </div>
  </section>
}
