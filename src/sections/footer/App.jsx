import {Wordmark,contact,pricing} from "../../Brand"
import {ArrowUp,ArrowUpRight} from 'lucide-react'

const groups=[
  ['Workspace', [['My projects','/workspace'],['New project','/workspace?project=new'],['Sample projects','#projects'],['Product tour','#tour']]],
  ['Trade network',[['General contractors','#general-contractors'],['Opportunities','/network'],['Invitations','/network?tab=Invitations'],['Bids','/network?tab=Bids'],['Purchase orders','/network?tab=Orders']]],
  ['Resources',[['Getting started','#workflow'],['Public works','#discovery'],['Access and sharing','#access'],['Common questions','#faq']]],
  ['Company',[['Pricing','#pricing'],['Request a quote',pricing],['Contact sales',contact],['Billing','/network?tab=Billing']]]
]
export default function Footer(){
  return <footer className="night">
    <div className="frame">
      <div className="links">
        <div className="identity"><a href="#hero"><Wordmark/></a><p>Construction bidding and procurement in Southern California.</p></div>
        {groups.map(([heading,links])=><div key={heading}>
          <h3>{heading}</h3>
          {links.map(([label,href])=><a key={label} href={href}>{label}{href.startsWith('mailto:')&&<ArrowUpRight size={13}/>}</a>)}
        </div>)}
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} D&amp;J Stratagem</span>
        <a href={contact}>hello@djstratageminc.com</a><a href="#hero">Back to top <ArrowUp size={15}/></a>
      </div>
      <div aria-hidden="true" className="skyline"/>
    </div>
  </footer>
}
