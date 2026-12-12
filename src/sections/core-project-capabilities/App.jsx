import {ArrowUpRight, MapPinned, Clock3, ListFilter, Download} from 'lucide-react'

const boards=[
  ['Municipal work','City of Laguna Niguel','Review city requests, notices, and bid deadlines.','https://www.cityoflagunaniguel.org/Bids.aspx','/brand/team.jpg'],
  ['Transportation','Caltrans contracts','Browse advertised construction contracts across California.','https://ppmoe.dot.ca.gov/des/oe/weekly-ads/all-adv-projects.php','/brand/field.jpg']
]
const tools=[
  [MapPinned,'Project details','Record the city, trade, and scope of work.'],
  [Clock3,'Deadlines','Keep the closing date beside your estimate.'],
  [ListFilter,'Bid stages','Filter saved, estimating, submitted, won, or lost bids.'],
  [Download,'CSV export','Download your current project list for reporting.']
]

export default function ProjectTools(){
  return <section className="frame band" id="discovery">
    <div className="split">
      <div><div className="kicker">Public works</div><h2>Find your next opportunity.</h2></div>
      <p>Check the official bid boards for open work. Save a project to track it in D&amp;J Stratagem, then submit through the agency’s own process.</p>
    </div>
    <div className="duo">
      {boards.map(([label,title,copy,href,image])=>
        <a href={href} key={title} rel="noreferrer" target="_blank">
          <img loading="lazy" src={image} alt=""/>
          <div className="copy"><div className="flexline">{label}<ArrowUpRight size={21}/></div>
            <h3>{title}</h3><p>{copy}</p>
          </div>
        </a>)}
    </div>
    <div className="tools">{tools.map(([Icon,title,copy])=>
      <div key={title} className="paper"><Icon size={21}/><h3>{title}</h3><p>{copy}</p></div>)}
    </div>
  </section>
}
