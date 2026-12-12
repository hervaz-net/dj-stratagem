import {FileText, Image, Sheet, Paperclip, ArrowRight, MessagesSquare, FolderOpen} from 'lucide-react'
const files=[[FileText,'Electrical scope.pdf','1.8 MB'],[Sheet,'Fixture schedule.xlsx','86 KB'],[Image,'Second floor.jpg','2.4 MB']]

export default function JobFiles(){
  return <section className="frame band" id="documents">
    <div className="lead"><div className="kicker">Project communication</div><h2>Keep the plans and the conversation together.</h2></div>
    <div className="duo">
      <div className="paper">
        <h3><FolderOpen/> Project files</h3><p>Share plans, photos, and spreadsheets up to 10 MB per file with the companies working on a request.</p>
        <div className="pane" aria-label="Example project files">
          <div className="flexline"><b>Attachments</b><Paperclip size={17}/></div>
          {files.map(([Icon,title,size])=><div className="file" key={title}><Icon size={20}/>{title}<small>{size}</small></div>)}
        </div>
      </div>
      <div className="paper">
        <h3><MessagesSquare/> Job messages</h3><p>Clarify the scope with one vendor or share an update with everyone who can see the request.</p>
        <div className="pane thread" aria-label="Example job conversation">
          <b>Pasadena Office Renovation</b>
          <div><small>Vendor</small>Should we include the after-hours tie-ins?</div>
          <div><small>Contractor</small>Yes. Please include testing on both floors, too.</div>
        </div>
      </div>
    </div>
    <a className="text-link" href="/network">Open trade network <ArrowRight size={16}/></a>
  </section>
}
