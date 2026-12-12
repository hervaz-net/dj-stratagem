"use client";

const weeks = [
  { title: 'Discovery and set-up.', items: ['We run discovery scripts on your existing setup', 'We map every issue, attachment, comment, and automation', 'You get a migration plan tailored to your organization'] },
  { title: 'Run in parallel', items: ['Define workflows that match how your team actually works', 'Connect to Slack, GitHub, Figma, and 50+ tools', 'Set up initiatives, cycles, and team structures'] },
  { title: 'Cut over and onboard', items: ['Experience a tool that moves as fast as you do', 'AI already knows your projects, your blockers, your priorities', 'No more fighting your software to get work done'] },
];
function Check() { return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>; }
export default function App() {
  return <main><section id="migrate" aria-label="Migrate"><div className="container">
    <div className="intro"><div className="copy"><h2>{'Two Fortune 10 companies\n chose Plane for their Jira migration.'}</h2><p>{"Get out of Jira, Linear, ClickUp, Asana, or Monday without leaving your data behind.\nFull migration support from day one, whether you're moving 50 people or 10,000"}</p></div>
      <div className="actions"><a className="primary" href="https://app.plane.so/sign-up">Get started free</a><a className="secondary" href="https://plane.so/talk-to-sales">Talk to a migration expert →</a></div>
    </div>
    <div className="timeline"><div className="ruler" aria-hidden="true"/><div className="weeks">{weeks.map((week, i) => <article className="week" key={week.title}><div className="week-heading"><div className="label">WEEK {i + 1}</div><h3>{week.title}</h3></div><ul>{week.items.map(item => <li key={item}><Check/><div><span>{item}</span></div></li>)}</ul></article>)}</div></div>
  </div></section></main>;
}
