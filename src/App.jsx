"use client"

import Navigation from "./sections/navigation/App.jsx"
import "./sections/navigation/style.css"
import Hero from "./sections/hero/App.jsx"
import "./sections/hero/style.css"
import CustomerLogos from "./sections/customer-logos/App.jsx"
import "./sections/customer-logos/style.css"
import FourProductsInOne from "./sections/four-products-in-one/App.jsx"
import "./sections/four-products-in-one/style.css"
import CustomerStories from "./sections/customer-stories/App.jsx"
import "./sections/customer-stories/style.css"
import ContextAwarePlaneAi from "./sections/context-aware-plane-ai/App.jsx"
import "./sections/context-aware-plane-ai/style.css"
import MigrationToPlane from "./sections/migration-to-plane/App.jsx"
import "./sections/migration-to-plane/style.css"
import CoreProjectCapabilities from "./sections/core-project-capabilities/App.jsx"
import "./sections/core-project-capabilities/style.css"
import SelfHosting from "./sections/self-hosting/App.jsx"
import "./sections/self-hosting/style.css"
import MobileWorkspace from "./sections/mobile-workspace/App.jsx"
import "./sections/mobile-workspace/style.css"
import AppsAgentsAndIntegrations from "./sections/apps-agents-and-integrations/App.jsx"
import "./sections/apps-agents-and-integrations/style.css"
import EnterpriseSecurityAnd from "./sections/enterprise-security-and/App.jsx"
import "./sections/enterprise-security-and/style.css"
import DeveloperToolsAndProject from "./sections/developer-tools-and-project/App.jsx"
import "./sections/developer-tools-and-project/style.css"
import ClosingCallToAction from "./sections/closing-call-to-action/App.jsx"
import "./sections/closing-call-to-action/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default function PlaneHome() {
  return (
    <>
      <div className="navigation-root"><Navigation /></div>
      <div className="hero-root"><Hero /></div>
      <div className="customer-logos-root"><CustomerLogos /></div>
      <div className="four-products-in-one-root"><FourProductsInOne /></div>
      <div className="customer-stories-root"><CustomerStories /></div>
      <div className="context-aware-plane-ai-root"><ContextAwarePlaneAi /></div>
      <div className="migration-to-plane-root"><MigrationToPlane /></div>
      <div className="core-project-capabilities-root"><CoreProjectCapabilities /></div>
      <div className="self-hosting-root"><SelfHosting /></div>
      <div className="mobile-workspace-root"><MobileWorkspace /></div>
      <div className="apps-agents-and-integrations-root"><AppsAgentsAndIntegrations /></div>
      <div className="enterprise-security-and-root"><EnterpriseSecurityAnd /></div>
      <div className="developer-tools-and-project-root"><DeveloperToolsAndProject /></div>
      <div className="closing-call-to-action-root"><ClosingCallToAction /></div>
      <div className="footer-root"><Footer /></div>
    </>
  )
}
