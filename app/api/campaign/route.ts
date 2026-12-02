import { readCampaignConfig } from '../../../lib/campaign-config';
import { NextResponse } from 'next/server';
import { unavailableSnapshot } from '../../../lib/campaign';
import { readVerifiedCampaign } from '../../../lib/verified-campaign';
import { paginateGifts, positiveInteger } from '../../../lib/gift-page';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'no-store' };

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const requested = positiveInteger(params.get('page'), 1, 1_000_000);
  const { mode, simulationEnabled } = readCampaignConfig();
  if (mode === 'demo') {
    const { demoSnapshot, maxSimulatedGifts } = await import('../../../lib/demo');
    const simulated = simulationEnabled ? positiveInteger(params.get('simulate'), 0, maxSimulatedGifts) : 0;
    const snapshot = demoSnapshot(simulated);
    const pinned = requested > 1 ? positiveInteger(params.get('view'), simulated, simulated) : simulated;
    const rows = pinned === simulated ? snapshot.gifts : demoSnapshot(pinned).gifts;
    return NextResponse.json({ ...paginateGifts(snapshot, rows, requested, String(pinned)), ...(simulationEnabled ? { maxSimulatedGifts } : {}) }, { headers });
  }
  if (mode !== 'live') return NextResponse.json(unavailableSnapshot, { headers });
  const verified = await readVerifiedCampaign();
  if (verified.state !== 'verified') return NextResponse.json(unavailableSnapshot, { headers });

  // An opaque public ID pins historical pagination as new rows are prepended.
  const view = requested > 1 ? params.get('view') : null;
  const anchor = verified.gifts.findIndex(gift => gift.id === view);
  const rows = anchor > 0 ? verified.gifts.slice(anchor) : verified.gifts;
  return NextResponse.json(paginateGifts(verified, rows, requested, rows[0]?.id ?? ''), { headers });
}
