import {ArrowRight} from 'lucide-react'

export default function ClosingCallToAction(){
  return <section id="cta">
    <div className="container content">
      <h2><span>Ready to price your next job?</span></h2>
      <div className="actions">
        <a className="cta-link primary" href="/network">Find projects <ArrowRight size={16}/></a>
        <a className="cta-link secondary" href="/workspace?project=new">Add a project</a>
      </div>
    </div>
  </section>
}
