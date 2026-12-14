"use client"
import {useState} from 'react'
import {ArrowRight,Play,Pause} from 'lucide-react'

const chapters = [
  ['Review the scope','Check the trade, location, and deadline before you price the work.'],
  ['Enter your estimate','Add your bid amount and the vendor or client you’re working with.'],
  ['Track the bid','Update the status after submitting your quote, then record the outcome.']
]

export default function BidWorkflow({video}){
  const [index,change]=useState(0)
  const [playing,play]=useState(false)
  const [fallback,setFallback]=useState(false)
  function jump(i){
    const el=video.current
    if(!el) return
    if(index===i && playing){el.pause();return}
    el.currentTime=i*6
    el.play().catch(()=>setFallback(true))
  }
  return <section id="tour" className="night band">
    <div className="frame">
      <div className="split">
        <div><div className="kicker">BidTracker tour</div><h2>From scope to submitted bid in 18 seconds.</h2></div>
        <div><p>Follow a sample electrical estimate for a two-floor office renovation in Pasadena.</p>
          <a href="/workspace?project=1" className="text-link">Try this project <ArrowRight size={16}/></a>
        </div>
      </div>
      <video id="walkthrough" ref={video} controls playsInline muted preload="metadata" poster="/tutorial.jpg" src="/tutorial.mp4"
        aria-label="D&J Stratagem walkthrough for the Pasadena Office Renovation"
        onTimeUpdate={e=>change(Math.min(2,Math.floor(e.currentTarget.currentTime/6)))}
        onPlay={()=>play(true)} onPause={()=>play(false)} onError={()=>setFallback(true)}/>
      {fallback && <a href="/tutorial.mp4" className="text-link">Open the walkthrough video <ArrowRight size={15}/></a>}
      <div className="trio">
        {chapters.map(([title,description],i)=><button key={title} aria-pressed={index===i&&playing} className={index===i?'active':''} onClick={()=>jump(i)}>
          <span>{index===i&&playing?<Pause size={15}/>:<Play size={15}/>} {title}</span>{description}
        </button>)}
      </div>
    </div>
  </section>
}
