"use client";

const stories = [
  {id:'fortyau', logo:'40au.svg', alt:'FortyAU', width:134, height:32, text:'Why FortyAU replaced Monday and Trello with Plane for flexible, self-hosted project delivery'},
  {id:'minimalart', logo:'minimalart.svg', alt:'minimalart', width:127, height:16, text:'Why MinimalArt replaced ClickUp with Plane for simpler project management'},
  {id:'vates', logo:'vates.svg', alt:'vates', width:35, height:36, text:'Why VATES replaced a Trello alternative with Plane as they scaled'},
  {id:'inits', logo:'inits.svg', alt:'inits', width:72, height:20, text:'How INITS built a real-world innovation lab for students with Plane'},
];
function StoryCard({story}) {
  return <a className={`story-card ${story.id==='fortyau'?'featured':''}`} href={`https://plane.so/customers/${story.id}`}>
    <div className="logo"><img src={`/plane/customer-stories/${story.logo}`} alt={story.alt} width={story.width} height={story.height}/></div>
    <div className="story-content"><p>{story.text}</p><div className="story-link">Read customer story<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></div></div>
  </a>;
}
function Testimonial() {
  return <div className="testimonial">
    <div className="quotation"><svg className="quote-mark" fill="none" viewBox="0 0 30 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0.5 16.233C0.5 12.82 1.59 9.68 3.77 6.83C5.96 3.99 8.66 1.71 11.88 0L13.28 2.49C11.73 3.62 10.32 4.84 9.08 6.14C7.83 7.43 6.76 8.96 5.88 10.72L8.76 13.05C9.96 13.98 10.76 14.91 11.18 15.84C11.6 16.78 11.8 17.76 11.8 18.8C11.8 20.4 11.31 21.67 10.32 22.6C9.34 23.534 8.09 24 6.58 24C5.59 24 4.71 23.82 3.93 23.46C3.15 23.09 2.45 22.65 1.83 22.14C0.94 20.27 0.5 18.3 0.5 16.233ZM16.72 16.233C16.72 12.82 17.81 9.68 19.99 6.83C22.172 3.99 24.87 1.71 28.1 0L29.5 2.49C27.94 3.62 26.54 4.84 25.29 6.14C24.043 7.43 22.98 8.96 22.09 10.72L24.98 13.05C26.17 13.98 26.98 14.91 27.4 15.84C27.81 16.78 28.02 17.76 28.02 18.8C28.02 20.4 27.53 21.67 26.54 22.6C25.55 23.534 24.3 24 22.8 24C21.81 24 20.92 23.82 20.15 23.46C19.37 23.09 18.664 22.65 18.04 22.14C17.16 20.27 16.72 18.3 16.72 16.233Z" fill="currentColor"/></svg>
      <p>The Plane team is creating a product that our business has been needing for years. Modern features, flexible workflows, without sacrificing reporting abilities.</p>
    </div>
    <div className="attribution"><div><div className="name">Duane Arnett</div><div className="company">FortyAU</div></div><div className="divider" aria-hidden="true"/><img src="/plane/customer-stories/40au.svg" alt="FortyAU" width="84" height="20"/></div>
  </div>;
}
export default function App() {
  return <main><section className="customer-stories" aria-label="Customer stories"><div className="container"><div className="stories-grid"><StoryCard story={stories[0]}/><Testimonial/>{stories.slice(1).map(story=><StoryCard key={story.id} story={story}/>)}</div></div></section></main>;
}
