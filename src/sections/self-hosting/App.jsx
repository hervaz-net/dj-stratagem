"use client";

const features = [
  ['Prime CLI', 'Install, configure, upgrade, back up, and monitor your instance with single commands. Multi-instance support, custom domain setup, and service scaling built in.'],
  ['Docker and Kubernetes', 'Deploy with Docker for quick setup or Kubernetes with Helm charts for production scale. Bring your own Postgres, Redis, and S3-compatible storage.'],
  ['God Mode', 'One admin panel for your entire instance. Configure SMTP, authentication methods, SSO, workspace security, and telemetry preferences from a single screen.']
];
export default function App() {
  return <main><section id="self-hosting" aria-labelledby="hosting-title"><div className="container">
    <div className="intro"><div className="heading-row"><h2 id="hosting-title">Self-host without compromise,<br/>on-prem and air-gapped</h2><p className="summary">The only modern project management platform built for environments where you control every layer.</p></div>
      <div className="actions"><a className="primary" href="https://developers.plane.so/self-hosting/overview#deployment-methods">Self-host Plane</a><a className="secondary" href="https://plane.so/talk-to-sales">Talk to a human →</a></div>
    </div>
    <div className="details"><picture className="illustration"><source media="(max-width: 767px)" srcSet="/plane/self-hosting/self-hosted-mobile.webp"/><img src="/plane/self-hosting/self-hosted.webp" alt="Self-hosted Plane"/></picture><div className="features">{features.map(([title,description])=><article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div>
  </div></section></main>
}
