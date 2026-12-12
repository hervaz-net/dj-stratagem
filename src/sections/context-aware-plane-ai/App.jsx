"use client";

import {useEffect,useRef,useState} from 'react';
const cards=[
 {title:'Answers from across your workspace',body:'Ask Plane AI anything. Status on a cycle, blockers on a project, what changed in a doc last week. It reads across your complete workspace.',image:'hierarchy'},
 {title:'Agents that do the work for you',body:'Built-in agents handle the busywork. Triage incoming requests, assign owners, track blockers, and ship updates automatically.',image:'agents'},
 {title:'Works where your team already talks',body:'Bring Plane AI into Slack or Teams. Turn conversations into work items, get updates, and keep projects moving without switching tools.',image:'works'}
];
export default function App(){
 const [active,setActive]=useState(0),[progress,setProgress]=useState(0);const started=useRef(0);
 function select(i){started.current=performance.now();setProgress(0);setActive(i)}
 useEffect(()=>{started.current=performance.now();let id=setInterval(()=>{let elapsed=performance.now()-started.current;if(elapsed>=4000){started.current=performance.now();setActive(i=>(i+1)%3);setProgress(0)}else setProgress(elapsed/40)},100);return()=>clearInterval(id)},[]);
 return <main><section id="insight" aria-label="Insight"><div className="container"><header><div className="eyebrow">PLANE AI</div><h2>AI that works because it knows your context</h2><p className="intro">Plane was not retrofitted for AI, it was built around it. Plane AI reads across every project, cycle, doc, and<br className="desktop"/>thread in your workspace. Agents take real assignments and do real work.</p><div className="actions"><a href="https://app.plane.so/sign-up">Get started free</a><a href="https://plane.so/talk-to-sales">Talk to a human →</a></div></header><div className="artwork">{cards.map((c,i)=><img key={c.image} className={i===active?'visible':''} src={'/plane/context-aware-plane-ai/'+c.image+'.jpg'} alt={c.title}/>)}</div><div className="cards">{cards.map((c,i)=><div className="card" key={c.image}><button type="button" className={i===active?'active':''} onClick={()=>select(i)} aria-pressed={i===active}>{i===active&&<div className="progress" style={{width:progress+'%'}}/>}<div className="title">{c.title}</div><div className="description">{c.body}</div></button></div>)}</div></div></section></main>
}
