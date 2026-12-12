import {ArrowUpRight, ArrowRight, MapPin} from 'lucide-react'
import {examples,photos} from '../../projects'

export default function Examples(){
  return <section id="projects" className="band">
    <div className="frame">
      <div className="split">
        <div><div className="kicker">Sample projects</div><h2>Try pricing a local job.</h2></div>
        <p>Pick a sample scope, enter your estimate, and choose a bid status. Save it to your workspace when you’re ready.</p>
      </div>
      <div className="trio">
        {examples.map(({name,city,trade,range},index)=>
          <a className="paper" key={name} href={'/workspace?project='+(index+1)}>
            <div className="photo"><img src={photos[index]} loading="lazy" alt=""/></div>
            <div className="copy">
              <div className="flexline"><span>{trade}</span><ArrowUpRight size={18}/></div>
              <h3>{name}</h3><p><MapPin size={15}/> {city}, CA</p>
              <div className="flexline amount">Estimated scope <b>${range}</b></div>
            </div>
          </a>)}
      </div>
      <a className="text-link" href="/network">Browse opportunities <ArrowRight size={16}/></a>
    </div>
  </section>
}
