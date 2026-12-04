'use client';

import { useState } from 'react';

export default function CheckoutPreview({ appreciationGift }: { appreciationGift?: string }) {
  const [share, setShare] = useState(false);
  const [review, setReview] = useState(false);
  const [giftPreference, setGiftPreference] = useState<"receive" | "decline">();

  return <form className="checkout-form" autoComplete="off" onSubmit={event => { event.preventDefault(); setReview(true); }}>
    <p className="preview-notice">Demonstration checkout. These sample details stay in this tab.</p>
    <fieldset>
      <legend>Donor information</legend>
      <label>Full name <input readOnly value="Sample Donor" /></label>
      <label>Email address <input type="email" readOnly value="donor@example.com" /></label>
    </fieldset>
    <fieldset>
      <legend>Public display preferences</legend>
      <label className="checkbox"><input type="checkbox" checked={share} onChange={event => setShare(event.target.checked)} /> Include my gift in recent activity</label>
      {share && <><label className="checkbox"><input type="checkbox" /> Show my name (leave unchecked to give anonymously)</label><label className="checkbox"><input type="checkbox" /> Show my gift amount</label><label className="checkbox"><input type="checkbox" /> Show my gift time</label></>}
    </fieldset>
    {appreciationGift && <fieldset>
      <legend>Appreciation gift preference</legend>
      <p>{appreciationGift} is shown here for demonstration. Choose a preference if you wish.</p>
      <label className="checkbox"><input type="radio" name="appreciation" checked={giftPreference === 'receive'} onChange={() => { setGiftPreference('receive'); setReview(false); }} /> Receive an appreciation gift, if eligible</label>
      <label className="checkbox"><input type="radio" name="appreciation" checked={giftPreference === 'decline'} onChange={() => { setGiftPreference('decline'); setReview(false); }} /> Decline the appreciation gift</label>
    </fieldset>}
    <fieldset>
      <legend>Payment</legend>
      <p>This demonstration uses no card details.</p>
      <button className="button" type="submit">Review preview</button>
      {review && <p role="status">Demonstration reviewed. No donation, payment or receipt was created.{giftPreference && ' Your sample gift preference stays in this tab.'}</p>}
    </fieldset>
  </form>;
}
