"use client";

import React from 'react';

const stores = [
  {name:'iOS', icon:'/plane/mobile-workspace/appstore.svg', href:'https://apps.apple.com/in/app/plane/id6657986465'},
  {name:'Android', icon:'/plane/mobile-workspace/playstore.svg', href:'https://play.google.com/store/apps/details?id=com.plane.so'},
];
function Arrow(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>}
export default function App(){return <section id="download" aria-label="Download"><div className="container"><div className="grid"><div className="copy"><div className="intro"><div className="eyebrow">Mobile</div><h2>Your entire workspace on your mobile on both our Cloud and your self-hosted instance</h2></div><div className="stores">{stores.map(store=><a className="store" key={store.name} href={store.href} target="_blank" rel="noopener noreferrer"><img src={store.icon} alt={store.name==='iOS'?'app-store':'play-store'}/><div className="store-label">Download for {store.name}<Arrow/></div></a>)}</div></div><picture className="art"><source media="(max-width:767px)" srcSet="/plane/mobile-workspace/mobile-mobile.webp"/><img src="/plane/mobile-workspace/mobile.webp" alt="Self-hosted Plane"/></picture></div></div></section>}
