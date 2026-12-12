"use client";

const products = [
  {id:'projects',name:'Projects (now Work)',title:'Project management that matches how your team works',description:'Initiatives set the direction. Projects, epics, and cycles break it down. Progress connects across every layer.',route:'project-management'},
  {id:'wiki',name:'Wiki',title:'Documentation built in for tribal knowledge',description:'Company knowledge in one place. Tied to the work that created it. Never stale, never lost.',route:'wiki'},
  {id:'ai',name:'Plane AI',title:'AI that knows your work, not just your prompts',description:'Assign agents to work items. Summarize progress across projects. Triage, draft, and act using the full context of your workspace.',route:'ai'},
  {id:'desk',name:'Desk',title:'Customer support that lives where your work does',description:'Turn requests into trackable work items. Route to the right team and close the loop automatically.'}
];
function ProductCard({product:p}) {
 const Tag=p.route?'a':'div';
 return <Tag className={`product-card ${p.id}`} {...(p.route?{href:`https://plane.so/${p.route}`}:{})}>
   <div className="card-copy">
    <div className="product-label"><img src={`/plane/four-products-in-one/${p.id}.svg`} alt=""/><span>{p.name}</span>{!p.route&&<span className="badge">Coming soon</span>}</div>
    <h3>{p.title}</h3><p>{p.description}</p>
   </div>
   <div className="media"><picture><source media="(max-width:767px)" srcSet={`/plane/four-products-in-one/${p.id}-mobile.webp`}/><img src={`/plane/four-products-in-one/${p.id}-1.webp`} alt={`${p.name} product illustration`}/></picture></div>
 </Tag>
}
export default function App(){return <main><section id="products" aria-label="Products"><div className="container"><div className="section-heading"><span className="eyebrow">THE PLATFORM</span><h2>Four products in one workspace <br/>for your whole org</h2></div><div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></div></section></main>}
