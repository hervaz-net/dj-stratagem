"use client";

const assets = '/plane/apps-agents-and-integrations/';
function Link({children, docs=false}) {
  return <a href={docs ? 'https://developers.plane.so/dev-tools/agents/building-an-agent' : 'https://plane.so/marketplace'} target={docs ? '_blank' : undefined} rel={docs ? 'noreferrer' : undefined}><span>{children} →</span></a>;
}
function Card({title, description, image, children}) {
  return <article className="card"><div className="copy"><div className="intro"><h3>{title}</h3><p>{description}</p></div>{children}</div><div className="illustration"><img src={assets+image} alt={image==='browse.webp' ? 'Marketplace apps including GitHub, GitLab, Slack, Sentry, Claude, Jira, VS Code, Raycast and Draw.io' : 'Example agent conversation reviewing Sprint 15 risks'} /></div></article>;
}
export default function App() {
  return <main><section id="apps" aria-label="Apps"><div className="container">
    <h2>Extend Plane with apps, agents, <br className="desktop-break"/>and your own integrations</h2>
    <div className="panels"><div className="top-grid">
      <Card title={<><span>Browse the</span><img className="market-logo" src={assets+'logo.svg'} alt="Marketplace" /></>} description="GitHub, GitLab, Slack, Sentry, and more. Sync issues, track PRs, and import from Jira, Linear, Asana, ClickUp or Monday." image="browse.webp"><Link>Go to Marketplace</Link></Card>
      <Card title="Build your own" description="Open API, webhooks, OAuth apps, and a native MCP server. Build custom integrations or AI agents that work inside Plane." image="build.webp"><Link docs>Read the docs</Link></Card>
    </div><article className="slack-card"><div className="slack-copy">
      <img className="slack-logo" src={assets+'slack.svg'} alt="Slack × Plane" />
      <div className="copy"><div className="intro"><h3>Don’t miss our AGI-like Slack integration.</h3><p><span className="mention">@Plane</span> in any Slack channel. Describe what needs to happen. Plane creates the work, assigns it, and syncs the thread back.</p></div><Link>Add Plane to Slack</Link></div>
      <p className="coming">Coming soon to Microsoft Teams</p>
    </div><div className="slack-media"><div className="slack-illustration"><img src={assets+'slack-image.webp'} alt="Slack thread showing Plane creating a rollout checklist from a conversation" /></div></div></article></div>
  </div></section></main>;
}
