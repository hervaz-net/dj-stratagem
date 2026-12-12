"use client";

const capabilities = [
  ['cycles', 'Cycles and sprints', 'Time-box work with velocity tracking and burndown charts built in'],
  ['documentation', 'Documentation built-in', 'Rich documentation features that live alongside projects'],
  ['Initiative', 'Initiatives and epics', 'Align team-level work to org-level goals with rollup tracking'],
  ['workflows', 'Workflows and approvals', 'Automate handoffs, reviews, and stage gates without plugins'],
];
export default function App() {
  return <main><section id="ai-native" aria-labelledby="capabilities-heading"><div className="container">
    <header className="intro">
      <div className="eyebrow">Core Capabilities</div>
      <div className="heading-row">
        <h2 id="capabilities-heading">Flexible features for every{'\n'}project, and all teams</h2>
        <p className="intro-description">Plane is fast to set-up and easy-to-adapt.{'\n'}Multiple views, time-boxed cycles, built-in docs, and real-time dashboards help teams plan and ship without fighting their tools.</p>
      </div>
      <div className="actions"><a className="primary" href="https://app.plane.so/sign-up">Get started free</a><a className="secondary" href="https://plane.so/talk-to-sales">Talk to a human →</a></div>
    </header>
    <div className="features">
      <div className="large-grid">
        <article className="feature views"><div className="copy"><h3>Every view your team needs</h3><p>Board, Spreadsheet, List, Gantt. Switch instantly. Every role sees the work that matters to them.</p></div><img className="illustration" src="/plane/core-project-capabilities/view.webp" alt="Board view with work items and view options" /></article>
        <article className="feature dashboard"><div className="copy"><h3>Real-time dashboards without the setup</h3><p>Track cycle velocity, workload, blockers, and scope changes with dashboards that populate automatically. No manual reports, no Friday status decks.</p></div><img className="illustration" src="/plane/core-project-capabilities/real-time.webp" alt="Work item completion chart for design and marketing" /></article>
      </div>
      <div className="small-grid">{capabilities.map(([icon,title,description])=><article className="capability" key={icon}><div className="icon"><img src={`/plane/core-project-capabilities/${icon}.svg`} alt="" /></div><div className="copy"><h3>{title}</h3><p>{description}</p></div></article>)}</div>
    </div>
  </div></section></main>
}
