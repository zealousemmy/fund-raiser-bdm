'use client';

import { useEffect, useState } from 'react';

export default function Fullscreen() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setEnabled(Boolean(document.fullscreenEnabled));
    const sync = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  async function toggle() {
    setError(false);
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setError(true);
    }
  }

  return enabled && <div><button className="button button-light" onClick={toggle}>{active ? 'Exit full screen' : 'Full screen'}</button>
    {error && <p role="status">Full screen is unavailable.</p>}
  </div>;
}
