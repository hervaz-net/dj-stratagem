import React from 'react';
import './style.css';

export default function App() {
  return (
    <main className="outreach-section">
      <section className="outreach-content" aria-labelledby="outreach-heading">
        <header className="outreach-header">
          <h1 id="outreach-heading">Automate Your Outreach</h1>
          <p>Create &amp; Launch campaigns in minutes.<br />Let Instantly AI craft and personalize outreach at scale.</p>
          <a className="start-button" href="https://app.instantly.ai/auth/signup">
            <span className="button-fill" aria-hidden="true" />
            <span className="button-label">Start For Free</span>
          </a>
        </header>
        <div className="workflow-panel" role="img" aria-label="Instantly AI helps set up an automated workflow that finds leads and connects to Slack.">
          <div className="workflow-layers">
            <img className="workflow-card ai-card" src="https://assets.21st.dev/42nd/studio/64f8658c3895e69548d7e378110bbd9df2d9a07a005eaed7302d2a61950fd491/assets/ai-panel.png" alt="" />
            <img className="workflow-connections" src="https://assets.21st.dev/42nd/studio/64f8658c3895e69548d7e378110bbd9df2d9a07a005eaed7302d2a61950fd491/assets/workflow.avif" alt="" />
            <img className="workflow-card finder-card" src="https://assets.21st.dev/42nd/studio/64f8658c3895e69548d7e378110bbd9df2d9a07a005eaed7302d2a61950fd491/assets/lead-finder.avif" alt="" />
          </div>
        </div>
      </section>
    </main>
  );
}
