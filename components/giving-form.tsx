'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { parseUsdAmount, presetDollars } from '../lib/amount';
import { appreciationGifts } from '../lib/campaign-content';
import { usd } from '../lib/campaign';

export default function GivingForm({ demo, initialAmount, customOnly }: { demo: boolean; initialAmount: number | null; customOnly: boolean }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const customInput = useRef<HTMLInputElement>(null);
  const initialDollars = initialAmount === null ? 100 : initialAmount / 100;
  const initialPreset = customOnly ? null : presetDollars.find(value => value === initialDollars) ?? null;
  const [preset, setPreset] = useState<number | null>(initialPreset);
  const [custom, setCustom] = useState(initialPreset === null && !customOnly ? String(initialDollars) : '');
  const [error, setError] = useState(false);
  const [passedForm, setPassedForm] = useState(false);
  const amount = parseUsdAmount(preset?.toString() ?? custom);
  const availableGift = amount !== null && appreciationGifts.find(gift => gift.approved && gift.available && gift.minimumCents !== undefined && amount >= gift.minimumCents);

  useEffect(() => {
    const element = form.current;
    if (!element) return;
    let visible = false;

    const syncSticky = () => {
      const show = element.getBoundingClientRect().bottom <= 0;
      if (show === visible) return;
      visible = show;
      setPassedForm(show);
    };

    syncSticky();
    window.addEventListener('scroll', syncSticky, { passive: true });
    window.addEventListener('resize', syncSticky);
    return () => {
      window.removeEventListener('scroll', syncSticky);
      window.removeEventListener('resize', syncSticky);
    };
  }, []);

  return <>
    <form className="giving-form" id="give" tabIndex={-1} ref={form} onSubmit={event => {
      event.preventDefault();
      if (!demo) return;
      if (amount === null) {
        setError(true);
        customInput.current?.focus();
        return;
      }
      router.push(`/checkout?amount=${(amount / 100).toFixed(2)}`);
    }}>
      <div className="giving-heading"><h2 className="giving-title">Be part of the mission.</h2><span aria-hidden="true">USD</span></div>
      <fieldset aria-label="One-time gift amount in US dollars">
        <div className="presets">
          {presetDollars.map(value => <label key={value}>
            <input type="radio" name="preset" checked={preset === value} onChange={() => { setPreset(value); setError(false); }} />
            <span>{usd(value * 100)}</span>
          </label>)}
        </div>
        <label className="sr-only" htmlFor="custom-amount">Custom amount</label>
        <div className="custom-field"><span aria-hidden="true">$</span><input id="custom-amount" ref={customInput} inputMode="decimal" value={custom} placeholder="Custom amount" aria-invalid={error} aria-describedby={error ? 'amount-error' : undefined} onChange={event => { setPreset(null); setCustom(event.target.value); setError(false); }} /></div>
        {error && <p className="form-error" id="amount-error" role="alert">Enter a positive USD amount with up to two decimal places.</p>}
        <button className="button give-submit" type="submit" disabled={!demo}>{!demo ? 'Giving currently unavailable' : amount === null ? 'Continue to giving' : `Give ${usd(amount)}`}</button>
      </fieldset>
      {availableGift && <p className="giving-note">This amount qualifies for {availableGift.title}.</p>}
      <p className="giving-note">{demo ? 'Demonstration checkout · No payment details collected' : 'See Giving FAQs for campaign status'}</p>
    </form>
    {passedForm && <a className="button sticky-give" href="#give">Give</a>}
  </>;
}
