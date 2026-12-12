"use client";

export default function App() {
  return <main><section id="hero" aria-label="Hero section"><div className="hero-container">
    <div className="hero-copy"><div className="hero-text">
      <div className="eyebrow"><span>Cloud, self-hosted and air-gapped ready</span></div>
      <div className="description"><h1>{'Project management and knowledge\nmanagement for teams and agents'}</h1>
        <p>{'Plane brings projects, docs, and AI-powered workflows into one unified\nworkspace so teams and agents can plan, execute, and stay aligned.'}</p>
      </div></div>
      <div className="actions"><a className="cta primary" href="https://app.plane.so/sign-up/">Try Plane Business for 14 days</a><a className="cta secondary" href="https://plane.so/talk-to-sales">Talk to a human →</a></div>
    </div>
    <picture className="hero-media"><source media="(max-width: 767px)" srcSet="/plane/hero/hero-mobile.webp"/><img src="/plane/hero/hero.webp" alt="hero"/></picture>
  </div></section></main>;
}
