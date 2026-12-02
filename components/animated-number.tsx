'use client';

import { useEffect, useRef, useState } from 'react';

type Format = (value: number) => string;

export function useAnimatedValue(value: number, ready: boolean) {
  const [shown, setShown] = useState(0);
  const current = useRef(0);
  const started = useRef(false);
  useEffect(() => {
    if (!ready) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const from = current.current;
    const duration = started.current ? 650 : 1500;
    started.current = true;
    if (preference.matches || from === value) {
      current.current = value;
      setShown(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      const fraction = preference.matches ? 1 : Math.min((now - start) / duration, 1);
      current.current = from + (value - from) * (1 - (1 - fraction) ** 3);
      setShown(current.current);
      if (fraction < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [ready, value]);
  return shown;
}

export default function AnimatedNumber({ value, ready, format }: { value: number; ready: boolean; format: Format }) {
  const shown = useAnimatedValue(value, ready);
  return <span className="animated-number"><span className="sr-only">{format(value)}</span><span className="number-reserve" aria-hidden="true">{format(value)}</span><span className="number-visible" aria-hidden="true">{format(shown)}</span></span>;
}

export function AnimatedProgress({ value, ready }: { value: number; ready: boolean }) {
  const shown = useAnimatedValue(value, ready);
  return <><progress className="sr-only" max={100} value={Math.min(100, value)} aria-label="Percentage funded" /><div className="animated-progress" aria-hidden="true"><span style={{ transform: `scaleX(${Math.min(100, shown) / 100})` }} /></div></>;
}

export function useEnterViewport<T extends HTMLElement = HTMLDivElement>() {
  const target = useRef<T>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const element = target.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) { setEntered(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { target, entered };
}
