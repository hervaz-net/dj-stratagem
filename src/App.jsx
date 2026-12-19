"use client"

import {useRef} from "react"
import "./brand.css"
import Navigation from "./sections/navigation/App.jsx"
import "./sections/navigation/style.css"
import Hero from "./sections/hero/App.jsx"
import "./sections/hero/style.css"
import HowItWorks from "./sections/how-it-works/App.jsx"
import "./sections/how-it-works/style.css"
import Trades from "./sections/customer-logos/App.jsx"
import "./sections/customer-logos/style.css"
import Platform from "./sections/four-products-in-one/App.jsx"
import "./sections/four-products-in-one/style.css"
import Examples from "./sections/customer-stories/App.jsx"
import "./sections/customer-stories/style.css"
import BidWorkflow from "./sections/bid-workflow/App.jsx"
import "./sections/bid-workflow/style.css"
import GettingStarted from "./sections/getting-started/App.jsx"
import "./sections/getting-started/style.css"
import ProjectTools from "./sections/core-project-capabilities/App.jsx"
import "./sections/core-project-capabilities/style.css"
import Orders from "./sections/self-hosting/App.jsx"
import "./sections/self-hosting/style.css"
import MobileWorkspace from "./sections/mobile-workspace/App.jsx"
import "./sections/mobile-workspace/style.css"
import JobFiles from "./sections/apps-agents-and-integrations/App.jsx"
import "./sections/apps-agents-and-integrations/style.css"
import Visibility from "./sections/enterprise-security-and/App.jsx"
import "./sections/enterprise-security-and/style.css"
import Pricing from "./sections/developer-tools-and-project/App.jsx"
import "./sections/developer-tools-and-project/style.css"
import AutomateYourOutreach from "./sections/automate-your-outreach/App.jsx"
import "./sections/automate-your-outreach/style.css"
import ClosingCallToAction from "./sections/closing-call-to-action/App.jsx"
import "./sections/closing-call-to-action/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default function StratagemHome() {
  const demo = useRef(null)

  return (
    <div className="dj-home">
      <div className="navigation-root"><Navigation /></div>
      <main>
        <div className="hero-root"><Hero /></div>
        <div className="customer-logos-root"><Trades /></div>
        <div className="how-it-works-root"><HowItWorks /></div>
        <div className="four-products-in-one-root"><Platform /></div>
        <div className="customer-stories-root"><Examples /></div>
        <div className="bid-workflow-root"><BidWorkflow video={demo} /></div>
        <div className="getting-started-root"><GettingStarted /></div>
        <div className="core-project-capabilities-root"><ProjectTools /></div>
        <div className="self-hosting-root"><Orders /></div>
        <div className="mobile-workspace-root"><MobileWorkspace /></div>
        <div className="apps-agents-and-integrations-root"><JobFiles /></div>
        <div className="enterprise-security-and-root"><Visibility /></div>
        <div className="developer-tools-and-project-root"><Pricing /></div>
        <div className="automate-your-outreach-root"><AutomateYourOutreach /></div>
        <div className="closing-call-to-action-root"><ClosingCallToAction /></div>
      </main>
      <div className="footer-root"><Footer /></div>
    </div>
  )
}
