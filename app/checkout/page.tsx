import { readCampaignConfig } from '../../lib/campaign-config';
import { parseUsdAmount } from '../../lib/amount';
import { usd } from '../../lib/campaign';
import CheckoutPreview from '../../components/checkout-preview';

export const dynamic = 'force-dynamic';

export default async function Checkout({ searchParams }: { searchParams: Promise<{ amount?: string | string[] }> }) {
  const demo = readCampaignConfig().mode === 'demo';
  const { amount } = await searchParams;
  const cents = typeof amount === 'string' ? parseUsdAmount(amount) : null;

  return <main className="checkout shell">
    <a className="text-link" href="/#give">← Back to campaign</a>
    <h1>Review your gift.</h1>
    {!demo ? <p>Campaign checkout is currently unavailable.</p> : cents === null ? <p>Choose a valid amount on the <a href="/#give">campaign page</a>.</p> : <div className="checkout-grid">
      <CheckoutPreview />
      <aside className="checkout-summary"><h2>Your gift</h2><p className="metric">{usd(cents)}</p><p>One-time gift · USD</p><a href="/#give">Change amount</a></aside>
    </div>}
  </main>;
}
