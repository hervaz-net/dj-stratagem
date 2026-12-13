import {ArrowUpRight, ListFilter, MailOpen, FileCheck2, Truck, MapPin, CircleCheck, Package, NotebookTabs, ChevronRight} from "lucide-react"
import {examples,photos} from "../../projects"

function ProjectList(){
  return <div className="pane list">
    <div className="flexline"><strong>Projects</strong><ListFilter size={17}/></div>
    {examples.map((item,i)=><div className="flexline item" key={item.name}>
      <img src={photos[i]} alt="" loading="lazy"/><div>{item.name}<small>{item.city} · {item.trade}</small></div><ChevronRight size={16}/>
    </div>)}
  </div>
}
function Invite(){
  return <div className="pane invite">
    <div className="flexline"><span className="tag cool">Invitation to bid</span><small>Due Jan 18</small></div>
    <strong>Pasadena Office Renovation</strong>
    <small><MapPin size={15}/> Pasadena, CA · Electrical</small>
    <p>Replace tenant lighting and branch circuits across two floors. Include testing and after-hours tie-ins.</p>
  </div>
}
function Compare(){
  return <div className="pane list">
    <div className="flexline"><strong>Bid comparison</strong><small>3 quotes</small></div>
    {[312500,319800,327250].map((price,i)=><div className="flexline offer" key={price}>
      <span>Vendor {String.fromCharCode(65+i)}</span><div><i style={{width:(100*price/327250)+'%'}}/></div>${price.toLocaleString('en-US')}
    </div>)}
  </div>
}
function Dispatch(){
  return <div className="pane shipment">
    <div className="flexline"><strong>Order #0184</strong><span className="tag ok">Shipped</span></div>
    <small>Westside Learning Center · Santa Monica</small>
    <div className="line">
      {[CircleCheck,Truck,Package].map((Icon,i)=><div key={i}><Icon size={24}/>{['Issued','Shipped','Received'][i]}</div>)}
    </div>
  </div>
}
const features=[
  [NotebookTabs,'Project tracking','Organize the jobs you want to bid on.','Keep deadlines, estimates, and notes together in your private workspace.','/workspace', ProjectList],
  [MailOpen,'Invitations','Get the scope to the right vendors.','Open a request to all network vendors or invite selected subcontractors to quote.','/network?tab=Invitations', Invite],
  [FileCheck2,'Bid comparison','See what each quote includes.','Review price and terms side by side before awarding the work.','/network?tab=Bids', Compare],
  [Truck,'Purchase orders','Follow the order to the jobsite.','Issue a purchase order, share tracking details, and confirm receipt.','/network?tab=Orders', Dispatch]
]

export default function Platform(){
  return <section id="platform" className="frame band">
    <div className="lead"><div className="kicker">The platform</div><h2>One place for your projects, bids, and orders.</h2></div>
    <div className="duo">
      {features.map(([Icon,name,title,copy,href,Graphic])=>
        <a className="paper" key={name} href={href}>
          <div className="copy"><div className="kicker"><Icon size={17}/>{name}<ArrowUpRight size={18}/></div>
            <h3>{title}</h3><p>{copy}</p></div>
          <div className="illustration" aria-hidden="true"><Graphic/></div>
        </a>)}
    </div>
  </section>
}
