import Link from 'next/link';
import { readCampaignConfig } from '../../lib/campaign-config';
import { parseUsdAmount } from '../../lib/amount';
import { usd } from '../../lib/campaign';
import { appreciationGifts } from '../../lib/campaign-content';
import CheckoutPreview from '../../components/checkout-preview';

export const dynamic = 'force-dynamic';

export default async function Checkout({ searchParams }: { searchParams: Promise<{ amount?: string | string[] }> }) {
  const demo = readCampaignConfig().mode === 'demo';
  const { amount } = await searchParams;
  const cents = typeof amount === 'string' ? parseUsdAmount(amount) : null;

  const gift = cents === null ? undefined : appreciationGifts.find(item => item.minimumCents !== undefined && cents >= item.minimumCents && (!item.approved || item.available));

  return <main className="checkout shell">
    <a className="text-link" href="/#give">← Back to campaign</a>
    <h1>Review your gift.</h1>
    {!demo ? <p>Campaign checkout is currently unavailable.</p> : cents === null ? <p>Choose a valid amount on the <a href="/#give">campaign page</a>.</p> : <div className="checkout-grid">
      <CheckoutPreview appreciationGift={gift?.title} />
      <aside className="checkout-summary"><h2>Your gift</h2><p className="metric">{usd(cents)}</p><p>One-time gift · USD</p><Link prefetch={false} href={`/?amount=${(cents / 100).toFixed(2)}#custom-amount`}>Change amount</Link></aside>
    </div>}
  </main>;
}
