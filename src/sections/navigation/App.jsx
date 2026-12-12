"use client";

import {useState, useRef, useEffect} from 'react';
import menus from './menus.json';
import './menu-styles.css';

const link = path => `https://plane.so${path}`;

function AccountLinks() {
  return <>
    <a href={link('/talk-to-sales')}>Contact sales</a>
    <a target="_blank" rel="noopener" href="https://app.plane.so/">Login</a>
  </>;
}

function MenuContent({name}) {
  return <div className="menu-content" key={name} dangerouslySetInnerHTML={{__html: menus[name]}} />;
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

  return <header id="navigation"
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
        <a href={link('/')} onMouseEnter={() => enter(null)}>
          <img src="/plane/navigation/logo-with-wordmark.svg" alt="Plane" width="96" height="20" />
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
        <a className="nav-link" onMouseEnter={() => !expanded && enter(null)} href={link('/pricing')}>Pricing</a>
        <a className="nav-link" onMouseEnter={() => !expanded && enter(null)} href={link('/self-hosted')}>Self-host Plane</a>
        <div className="mobile-account"><AccountLinks /></div>
      </div>
      <div className="nav-actions" onMouseEnter={() => !expanded && enter(null)}>
        <AccountLinks />
        <a className="start" target="_blank" rel="noopener" href="https://app.plane.so/sign-up">Get started free</a>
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
