'use client';

import { useEffect, useRef, useState } from 'react';

type Initiative = { title: string; body: string; image?: string; alt?: string; href?: string };

export default function InitiativeCarousel({ initiatives, testimonies = false }: { initiatives: Initiative[]; testimonies?: boolean }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    function sync() {
      if (element) setEdges({
        start: element.scrollLeft <= 1,
        end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      });
    }
    const resize = new ResizeObserver(sync);
    resize.observe(element);
    element.addEventListener('scroll', sync, { passive: true });
    sync();
    return () => { resize.disconnect(); element.removeEventListener('scroll', sync); };
  }, []);

  function move(direction: number) {
    const item = rail.current?.firstElementChild;
    if (!item) return;
    const gap = Number.parseFloat(getComputedStyle(rail.current!).columnGap) || 0;
    rail.current?.scrollBy({ left: direction * (item.getBoundingClientRect().width + gap) });
  }

  const section = testimonies ? 'testimonies' : 'impact';
  const item = testimonies ? 'testimony' : 'initiative';
  const railId = `${section}-rail`;

  return <section className={section} id={section} aria-labelledby={`${section}-title`}>
    <div className="shell impact-heading">
      {testimonies ? <div><h2 id="testimonies-title">Lives touched. Faith strengthened.</h2><p>Discover stories from people whose lives have been impacted through the ministry.</p></div> :
        <div><p className="eyebrow">Our impact</p><h2 id="impact-title">One mission. Many expressions.</h2></div>}
      <div className="carousel-controls">
        <button type="button" aria-label={`Previous ${item}`} aria-controls={railId} onClick={() => move(-1)} disabled={edges.start}>←</button>
        <button type="button" aria-label={`Next ${item}`} aria-controls={railId} onClick={() => move(1)} disabled={edges.end}>→</button>
      </div>
    </div>
    <ul className="initiative-rail" id={railId} tabIndex={0} ref={rail} aria-label={testimonies ? 'Ministry praise reports' : 'Ministry initiatives'} onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
      {initiatives.map(initiative => <li key={initiative.title} className={initiative.image ? 'initiative-card has-photo' : 'initiative-card'}>
        {initiative.image && <img src={initiative.image} alt={initiative.alt ?? ''} loading="lazy" onError={event => { event.currentTarget.hidden = true; }} width="680" height="850" />}
        <div className="initiative-caption">
          {testimonies && <p className="eyebrow">{initiative.body}</p>}<h3>{initiative.title}</h3>{!testimonies && <p>{initiative.body}</p>}
          {initiative.href && <a href={initiative.href} aria-label={`${testimonies ? 'Read the published praise report by' : 'Explore'} ${initiative.title}`}>{testimonies ? 'Read the published report' : 'Explore'} <span aria-hidden="true">↗</span></a>}
        </div>
      </li>)}
    </ul>
    {testimonies && <div className="shell"><a className="text-link" href="https://bibledavids.org/praise-report/">Share your testimony <span aria-hidden="true">↗</span></a></div>}
  </section>;
}
