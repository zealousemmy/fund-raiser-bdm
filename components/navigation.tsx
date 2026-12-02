'use client';

import { useEffect, useRef, useState } from 'react';

const links = [['The Mission', '#mission'], ['Our Impact', '#impact'], ['Campaign Progress', '#progress']];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return <header className="site-header"><div className="shell nav">
    <a className="brand" href="https://bibledavids.org/">Bible Davids <span>Ministries</span></a>
    <nav className="desktop-nav" aria-label="Campaign">{links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
    <div className="nav-actions">
      <a className="button" href="#give" onClick={() => setOpen(false)}>Give now</a>
      <button className="menu-trigger" type="button" ref={trigger} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </div>
    <nav className="mobile-nav" aria-label="Mobile campaign" id="mobile-menu" hidden={!open}>
      {links.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}
    </nav>
  </div></header>;
}
