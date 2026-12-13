"use client";

import {useState, useRef, useEffect} from 'react';
import { ClipboardList, FolderKanban, BookOpen, Building2, Truck, Mail, Users, FileText, CirclePlay, HardHat, Handshake, Compass } from 'lucide-react';
import { Wordmark, contact } from '../../Brand';

const menus = {
  Platform: [
    [FolderKanban,'My workspace','Track estimates and bid deadlines','/workspace'],
    [Mail,'Invitations','Review requests from contractors','/network?tab=Invitations'],
    [ClipboardList,'Bids','Review pricing and terms','/network?tab=Bids'],
    [Truck,'Purchase orders','Track awards and deliveries','/network?tab=Orders']
  ],
  Teams: [
    [HardHat,'General Contractors','Manage bids, RFIs, and awards','#general-contractors'],
    [Handshake,'Vendors','Quote work and fulfill orders','#field'],
    [Building2,'Add a company','Set up your network profile','/network?new=company'],
    [Users,'Access and sharing','See who can view your work','#access']
  ],
  Resources: [
    [CirclePlay,'Product tour','Watch an estimate take shape','#tour'],
    [BookOpen,'Sample projects','Try an example in your workspace','#projects'],
    [Compass,'Public opportunities','Find local bid boards','#discovery'],
    [FileText,'Project files','Share documents and messages','#documents']
  ]
};

function AccountLinks() {
  return <a href={contact}>Contact sales</a>;
}

function MenuContent({name}) {
  return <div className="menu-content" key={name}><div className="menu-items">
    {menus[name].map(([Icon,title,copy,href])=>
      <a role="menuitem" key={title} href={href}><Icon size={21}/><span>{title}<small>{copy}</small></span></a>)}
  </div></div>;
}

export default function App() {
  const [open, setOpen] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const timer = useRef();
  const toggle = useRef(null);
  const activeTrigger = useRef(null);
  const pinned = useRef(null);

  function enter(name) {
    clearTimeout(timer.current);
    if (name !== open) pinned.current = null;
    setOpen(name);
  }

  function leave() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => enter(null), 150);
  }

  function close() {
    setExpanded(false);
    enter(null);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  return <header id="navigation" onClick={event=>{if(event.target.closest("a")) close()}}
    onPointerLeave={event => { if (!expanded && event.pointerType === 'mouse') leave(); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
    onKeyDown={event => {
      if (event.key === 'Escape') {
        (expanded ? toggle : activeTrigger).current?.focus();
        close();
      }
    }}>
    <nav className="navigation-inner">
      <div className="brand">
        <a href="/" onMouseEnter={() => enter(null)}>
          <Wordmark/>
        </a>
      </div>
      <div className={expanded ? 'nav-center expanded' : 'nav-center'} id="primary-navigation">
        {Object.keys(menus).map(name => <div className="nav-group" key={name}>
          <button aria-haspopup="menu" aria-expanded={open === name}
            aria-controls={open === name ? 'nav-panel' : undefined}
            className={open === name ? 'nav-trigger active' : 'nav-trigger'}
            onPointerEnter={event => {
              if (!expanded && event.pointerType === 'mouse') enter(name);
            }}
            onClick={event => {
              activeTrigger.current = event.currentTarget;
              const next = open === name && (expanded || pinned.current === name) ? null : name;
              enter(next);
              pinned.current = next;
            }}>{name}</button>
          {expanded && open === name && <div id="nav-panel" role="menu"><MenuContent name={name} /></div>}
        </div>)}
        <a className="nav-link" onMouseEnter={() => !expanded && enter(null)} href="/network">Trade network</a>
        <a className="nav-link" onMouseEnter={() => !expanded && enter(null)} href="#pricing">Pricing</a>
        <div className="mobile-account"><a href="/workspace">Open workspace</a><AccountLinks /></div>
      </div>
      <div className="nav-actions" onMouseEnter={() => !expanded && enter(null)}>
        <AccountLinks />
        <a className="start" href="/workspace">Open workspace</a>
        <button type="button" className="menu-toggle" ref={toggle}
          aria-expanded={expanded} aria-label={expanded ? 'Close menu' : 'Open menu'}
          aria-controls="primary-navigation" onClick={() => { enter(null); setExpanded(!expanded); }} />
      </div>
    </nav>
    {open && !expanded && <div id="nav-panel" className="menu-layer" onMouseEnter={() => clearTimeout(timer.current)}>
      <div role="menu"><MenuContent name={open} /></div>
      <div className="backdrop" onMouseEnter={leave} onClick={close} />
    </div>}
  </header>;
}
