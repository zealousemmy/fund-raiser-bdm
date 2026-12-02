'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { type CampaignSnapshot, type PublicGift, unavailableSnapshot, usd } from '../lib/campaign';

import AnimatedNumber, { AnimatedProgress, useEnterViewport } from './animated-number';
import { pageNumbers } from '../lib/gift-page';

const currency = (value: number) => usd(Math.round(value));
const percentage = (value: number) => value.toFixed(1) + '%';
const integer = (value: number) => Math.round(value).toLocaleString('en-US');
const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function initials(displayName: string) {
  if (displayName === 'Anonymous') return '•';
  const words = displayName.match(/[\p{L}\p{N}]+/gu) ?? [];
  const first = words[0]?.charAt(0) ?? '•';
  const last = words.length > 1 ? words.at(-1)?.charAt(0) ?? '' : '';
  return (first + last).toUpperCase();
}

function relativeTime(date: string, clock: number) {
  const minutes = Math.max(0, Math.floor((clock - Date.parse(date)) / 60_000));
  if (!Number.isFinite(minutes)) return '';
  if (minutes < 60) return relative.format(-minutes, 'minute');
  if (minutes < 1440) return relative.format(-Math.floor(minutes / 60), 'hour');
  return relative.format(-Math.floor(minutes / 1440), 'day');
}

export default function Progress({ live = false, children }: { live?: boolean; children?: ReactNode }) {
  const [data, setData] = useState<CampaignSnapshot>(unavailableSnapshot);
  const [query, setQuery] = useState({ page: 1, view: '', simulated: 0 });
  const [now, setNow] = useState(0);
  const [pending, setPending] = useState(true);
  const [failed, setFailed] = useState(false);
  const [highlight, setHighlight] = useState<string[]>([]);
  const latest = useRef<PublicGift[]>([]);
  const highlightedIds = useRef(new Set<string>());
  const progressView = useEnterViewport();
  const activityView = useEnterViewport<HTMLDListElement>();

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    let delay = 10_000;
    const params = new URLSearchParams({ page: String(query.page), simulate: String(query.simulated) });
    if (query.view) params.set('view', query.view);

    async function refresh() {
      try {
        const response = await fetch(`/api/campaign?${params}`, {
          cache: 'no-store',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        });
        if (!response.ok) throw new Error('Campaign unavailable');
        const snapshot: CampaignSnapshot = await response.json();
        if (controller.signal.aborted) return;
        if (query.page === 1 && snapshot.state === 'verified') {
          const previous = latest.current;
          const previousHead = previous[0];
          const previousHeadIndex = snapshot.gifts.findIndex(gift => gift.id === previousHead?.id);
          const incoming = snapshot.gifts.filter((gift, index) => previousHead &&
            !highlightedIds.current.has(gift.id) && !previous.some(old => old.id === gift.id) &&
            (previousHeadIndex > 0 ? index < previousHeadIndex :
              Boolean(gift.receivedAt && previousHead.receivedAt && gift.receivedAt > previousHead.receivedAt)));
          if (incoming.length) {
            for (const gift of incoming) highlightedIds.current.add(gift.id);
            setHighlight(incoming.map(gift => gift.id));
          }
          latest.current = snapshot.gifts;
        }
        setData(snapshot);
        setNow(Date.now());
        setFailed(false);
        delay = 10_000;
      } catch {
        if (!controller.signal.aborted) {
          setFailed(true);
          delay = Math.min(delay * 2, 60_000);
        }
      }
      if (!controller.signal.aborted) {
        setPending(false);
        timer = setTimeout(refresh, delay);
      }
    }
    void refresh();
    return () => { controller.abort(); clearTimeout(timer); };
  }, [query]);

  const page = data.page;
  const last = page ? Math.max(1, Math.ceil(page.total / page.size)) : 1;
  const newer = page && page.number > 1 && page.newestId !== page.viewNewestId;
  function navigate(number: number) {
    setPending(true);
    setHighlight([]);
    setQuery(current => ({ ...current, page: number, view: number === 1 ? '' : page?.view ?? '' }));
  }
  function simulate() {
    setPending(true);
    setQuery(current => ({ ...current, simulated: Math.min(current.simulated + 1, data.maxSimulatedGifts ?? 0) }));
  }

  const raised = data.state === 'verified' ? data.raisedCents : null;
  const funded = raised === null ? null : 100 * raised / data.goalCents;
  const date = data.demo && data.asOf ? Date.parse(data.asOf) : now;
  const countLabel = data.demo ? 'Sample contributions' : 'Confirmed contributions';

  return <>
    <section className="progress-section" id="progress" aria-labelledby="progress-title">
      <div className="shell progress-layout">
        <div><p className="eyebrow">{data.demo ? 'Demonstration data · Fictional figures' : 'Campaign progress'}</p>
          <h2 id="progress-title">{usd(data.goalCents)} <em>campaign goal.</em></h2>
          <p className="muted">USD · Bible Davids Ministries</p>
        </div>
        <div className="progress-details" ref={progressView.target}>
          {raised !== null && funded !== null ? <>
            <div className="progress-heading"><strong><AnimatedNumber value={raised} ready={progressView.entered} format={currency} /> raised</strong><span><AnimatedNumber value={funded} ready={progressView.entered} format={percentage} /> funded</span></div>
            <AnimatedProgress value={funded} ready={progressView.entered} />
            <div className="progress-meta"><span><AnimatedNumber value={data.giftCount ?? 0} ready={progressView.entered} format={integer} /> {countLabel.toLowerCase()}</span><span><AnimatedNumber value={Math.max(0, data.goalCents - raised)} ready={progressView.entered} format={currency} /> remaining</span></div>
          </> : <p role="status">{failed || data.state === 'unavailable' ? 'Campaign updates are temporarily unavailable.' : 'Verified totals will appear here once available.'}</p>}
        </div>
        {!live && <a className="button" href="#give">Give now <span aria-hidden="true">↗</span></a>}
      </div>
    </section>
    {children}
    <section className="activity" id="activity" aria-labelledby="activity-title">
      <div className="shell activity-layout">
        <div className="activity-copy">
          <p className="eyebrow">{data.demo ? 'Demonstration data · Fictional gifts' : 'Campaign transparency'}</p>
          <h2 id="activity-title">See generosity<br /> in action.</h2>
          <p>Follow campaign contributions here. Names, gift amounts and times appear according to each giver’s preferences.</p>
          <dl className="activity-metrics" ref={activityView.target}>
            <div><dt>Raised in USD</dt><dd>{raised === null ? '—' : <AnimatedNumber value={raised} ready={activityView.entered} format={currency} />}</dd></div>
            <div><dt>{countLabel}</dt><dd>{data.giftCount === null ? '—' : <AnimatedNumber value={data.giftCount} ready={activityView.entered} format={integer} />}</dd></div>
          </dl>
          {Boolean(data.maxSimulatedGifts) && <div className="demo-controls"><button type="button" className="button outline" disabled={pending || query.simulated >= (data.maxSimulatedGifts ?? 0)} onClick={simulate}>Simulate a fictional $125 gift</button></div>}
          {!live && <a className="text-link" href="/live">Open live display <span aria-hidden="true">↗</span></a>}
        </div>
        <div className="activity-feed">
          <h3>Recent contributions</h3>
          <div className="feed-update" aria-live="polite">{newer && <button className="text-button" type="button" onClick={() => navigate(1)} disabled={pending}>New contributions available · View latest</button>}{failed && 'Contribution updates are temporarily unavailable.'}</div>
          {raised !== null && data.gifts.length ? <>
            <ul id="gift-feed" className="paged-gifts" key={page?.number} aria-busy={pending}>{data.gifts.map(gift => <li key={gift.id} className={page?.number === 1 && highlight.includes(gift.id) ? 'new-gift' : undefined}>
              <span className="gift-identity"><span className="gift-avatar" aria-hidden="true">{initials(gift.displayName)}</span><span className="gift-name" title={gift.displayName}>{gift.displayName}</span></span>
              <strong>{gift.amountCents === null ? 'Private gift' : usd(gift.amountCents)}</strong>
              {gift.receivedAt && <time dateTime={gift.receivedAt}>{relativeTime(gift.receivedAt, date)}</time>}
            </li>)}</ul>
            {page && <>
              <p className="feed-range" aria-live="polite">Showing {(page.number - 1) * page.size + 1}–{(page.number - 1) * page.size + data.gifts.length} of {page.total.toLocaleString('en-US')} public contributions</p>
              <nav className="gift-pagination" aria-label="Contribution pages">
                <button type="button" aria-label="Previous page" aria-controls="gift-feed" aria-disabled={pending || page.number === 1} onClick={() => { if (!pending && page.number > 1) navigate(page.number - 1); }}>←</button>
                {pageNumbers(page.number, last).map(number => typeof number === 'string' ? <span key={number} aria-hidden="true">…</span> :
                  <button key={number} type="button" aria-label={`Page ${number}`} aria-current={page.number === number ? 'page' : undefined} aria-controls="gift-feed" aria-disabled={pending || page.number === number} onClick={() => { if (!pending && page.number !== number) navigate(number); }}>{number}</button>)}
                <button type="button" aria-label="Next page" aria-controls="gift-feed" aria-disabled={pending || page.number === last} onClick={() => { if (!pending && page.number < last) navigate(page.number + 1); }}>→</button>
              </nav>
            </> }
          </> : <p className="feed-empty">{pending ? 'Loading contributions…' : raised === null ? 'Public contributions will appear once verified campaign records are available.' : 'No contributions have been shared publicly yet.'}</p>}
        </div>
      </div>
    </section>
  </>;
}
