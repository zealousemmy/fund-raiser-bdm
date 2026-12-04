'use client';

import { useState } from 'react';
import { approvedTestimonies, ministryLinks } from '../lib/campaign-content';

export default function Testimonies() {
  const [index, setIndex] = useState(0);
  const count = approvedTestimonies.length;

  return <section id="stories" className="stories">
    <div className="shell stories-layout">
      <figure className="editorial-image"><img src="/media/ministry-prayer.webp" alt="Prayer at a Bible Davids Ministries gathering" width="950" height="830" loading="lazy" /></figure>
      <div>
        <h2>Real lives. Real testimonies.</h2>
        {count > 0 ? <>
          <div className="testimony-reports" aria-live="polite">
            {approvedTestimonies.map((report, position) => <div className="testimony-report" key={report.name} aria-hidden={index !== position} inert={index !== position}>
              {report.photograph && <img src={report.photograph.src} alt={report.photograph.alt} loading="lazy" />}
              <blockquote><p>{report.text}</p><footer>{report.name}</footer></blockquote>
              {report.video && <a className="text-link" href={report.video}>Watch the testimony</a>}
            </div>)}
          </div>
          {count > 1 && <div className="testimony-controls" aria-label="Testimony controls">
            <button type="button" onClick={() => setIndex((index + count - 1) % count)}>Previous</button>
            <span>{index + 1} / {count}</span>
            <button type="button" onClick={() => setIndex((index + 1) % count)}>Next</button>
          </div>}
        </> : <p>Read first-person accounts of faith, prayer and encounters with God from the ministry’s published praise reports.</p>}
        <a className="text-link" href={ministryLinks.stories}>Visit the ministry’s testimony page</a>
      </div>
    </div>
  </section>;
}
