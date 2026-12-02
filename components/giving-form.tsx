'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { parseUsdAmount, presetDollars } from '../lib/amount';
import { usd } from '../lib/campaign';

export default function GivingForm({ demo }: { demo: boolean }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const customInput = useRef<HTMLInputElement>(null);
  const [preset, setPreset] = useState<number | null>(100);
  const [custom, setCustom] = useState('');
  const [error, setError] = useState(false);
  const [passedHero, setPassedHero] = useState(false);
  const amount = parseUsdAmount(preset?.toString() ?? custom);

  useEffect(() => {
    if (!form.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPassedHero(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
    });
    observer.observe(form.current);
    return () => observer.disconnect();
  }, []);

  return <>
    <form className="giving-form" id="give" ref={form} onSubmit={event => {
      event.preventDefault();
      if (amount === null) {
        setError(true);
        customInput.current?.focus();
        return;
      }
      router.push(`/checkout?amount=${(amount / 100).toFixed(2)}`);
    }}>
      <fieldset>
        <legend>Give once <span>USD</span></legend>
        <div className="presets">
          {presetDollars.map(value => <label key={value}>
            <input type="radio" name="preset" checked={preset === value} onChange={() => { setPreset(value); setError(false); }} />
            <span>{usd(value * 100)}</span>
          </label>)}
        </div>
        <label className="custom-label" htmlFor="custom-amount">Custom amount</label>
        <div className="custom-field"><span aria-hidden="true">$</span><input id="custom-amount" ref={customInput} inputMode="decimal" value={custom} placeholder="Other amount" aria-invalid={error} aria-describedby={error ? 'amount-error' : undefined} onFocus={() => setPreset(null)} onChange={event => { setPreset(null); setCustom(event.target.value); setError(false); }} /></div>
        {error && <p className="form-error" id="amount-error" role="alert">Enter a positive USD amount with up to two decimal places.</p>}
        <button className="button give-submit" type="submit" disabled={!demo}>{amount === null ? 'Continue to giving' : `Continue with ${usd(amount)}`} <span aria-hidden="true">→</span></button>
      </fieldset>
      <p className="giving-note">{demo ? 'Demonstration checkout · No payment details collected' : 'Campaign checkout is currently unavailable'}</p>
    </form>
    {passedHero && <a className="button sticky-give" href="#give">Give now <span aria-hidden="true">↑</span></a>}
  </>;
}
