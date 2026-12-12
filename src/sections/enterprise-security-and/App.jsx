"use client";

const cards = [
  { image: 'certified-browser.avif', title: 'Certified across four compliance standards', description: 'SOC 2, ISO 27001, GDPR, and CCPA compliance out of the box. Independently audited, continuously monitored.', href: 'https://security.plane.so/', link: 'Go to security.plane.so →', newTab: true },
  { image: 'uptime-optimized.webp', title: 'Fully committed uptime SLA', description: 'Automatic backups, real-time scaling, and multi-layer failovers. Built to stay up when it matters most.', href: 'https://status.plane.so/', link: 'Go to status.plane.so →', newTab: true },
  { image: 'identify-browser.avif', title: 'Identity and access at every layer', description: 'SSO, SAML, and LDAP across every workspace. Authenticate your way.', href: 'https://plane.so/solutions/enterprise-teams', link: 'Go to /enterprise →' },
];

export default function App() {
  return <main>
    <section id="enterprise" aria-labelledby="enterprise-title">
      <div className="container">
        <div className="intro">
          <h2 id="enterprise-title">{'Enterprise-grade security,\ncompliance, and control'}</h2>
          <p className="summary">Plane meets the security and compliance standards your InfoSec team requires, across cloud and self-hosted deployments.</p>
        </div>
        <div className="cards">
          {cards.map(card => <article key={card.image}>
            <div className="illustration"><div className="media"><img src={'/plane/enterprise-security-and/' + card.image} alt={card.title} /></div></div>
            <div className="card-copy">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <div className="link-row"><a href={card.href} target={card.newTab ? '_blank' : undefined} rel={card.newTab ? 'noreferrer' : undefined}>{card.link}</a></div>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  </main>;
}
