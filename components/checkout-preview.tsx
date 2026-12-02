'use client';

import { useState } from 'react';

export default function CheckoutPreview() {
  const [share, setShare] = useState(false);
  const [review, setReview] = useState(false);

  return <form className="checkout-form" autoComplete="off" onSubmit={event => { event.preventDefault(); setReview(true); }}>
    <p className="preview-notice">Checkout preview. Use invented details only. Entries stay in this tab and clear when you leave.</p>
    <fieldset>
      <legend>Donor information</legend>
      <label>Full name <input required placeholder="Sample Donor" /></label>
      <label>Email address <input type="email" required placeholder="donor@example.com" /></label>
    </fieldset>
    <fieldset>
      <legend>Public display preferences</legend>
      <label className="checkbox"><input type="checkbox" checked={share} onChange={event => setShare(event.target.checked)} /> Include my gift in recent activity</label>
      {share && <><label className="checkbox"><input type="checkbox" /> Show my name (leave unchecked to give anonymously)</label><label className="checkbox"><input type="checkbox" /> Show my gift amount</label><label className="checkbox"><input type="checkbox" /> Show my gift time</label></>}
    </fieldset>
    <fieldset>
      <legend>Payment</legend>
      <p>Payment fields will be available through the verified payment provider when campaign giving opens.</p>
      <button className="button" type="submit">Review preview</button>
      {review && <p role="status">Preview reviewed. No donation was submitted and no payment was taken.</p>}
    </fieldset>
  </form>;
}
