import { isDeepStrictEqual } from 'node:util';
import { campaign, unavailableSnapshot, type CampaignSnapshot, type PublicGift } from './campaign.ts';

/**
 * A current, reconciled record for one contribution. Adapters must authenticate
 * the source and resolve out-of-order events before constructing these records.
 */
export type ReconciledGift = {
  source: string;
  transactionId: string;
  campaignId: string;
  currency: string;
  mode: 'live' | 'test';
  status: 'confirmed' | 'pending' | 'failed' | 'refunded' | 'reversed';
  grossCents: number;
  refundedCents: number;
  confirmedAt: string | null;
  receipt: { verifiedBy: string; reference: string } | null;
  visibility: {
    publicId: string;
    feed: boolean;
    name: string | null;
    amount: boolean;
    time: boolean;
  } | null;
};

export function projectCampaign(records: readonly ReconciledGift[] | null, publicLimit = 8): CampaignSnapshot {
  const unavailable: CampaignSnapshot = { ...unavailableSnapshot, state: 'unavailable' };
  if (!records) return unavailable;

  const unique = new Map<string, ReconciledGift>();
  for (const record of records) {
    if (record.mode !== 'live') continue;
    if (!record.source.trim() || !record.transactionId.trim()) return unavailable;
    const key = JSON.stringify([record.source, record.transactionId]);
    const previous = unique.get(key);
    // Conflicting records mean reconciliation has not reached a consistent view.
    if (previous && !isDeepStrictEqual(previous, record)) return unavailable;
    unique.set(key, record);
  }

  let raisedCents = 0;
  let giftCount = 0;
  const publicRows: { timestamp: number; gift: PublicGift }[] = [];
  const publicIds = new Set<string>();
  const offlineReceipts = new Set<string>();

  for (const record of unique.values()) {
    if (record.campaignId !== campaign.id || record.currency !== campaign.currency || record.status !== 'confirmed') continue;
    if (record.source === 'offline') {
      const reference = record.receipt?.reference.trim();
      if (!record.receipt?.verifiedBy.trim() || !reference) continue;
      if (offlineReceipts.has(reference)) return unavailable;
      offlineReceipts.add(reference);
    }
    const timestamp = record.confirmedAt ? Date.parse(record.confirmedAt) : NaN;
    const net = record.grossCents - record.refundedCents;
    if (!Number.isSafeInteger(record.grossCents) || !Number.isSafeInteger(record.refundedCents) ||
      record.refundedCents < 0 || net < 0 || !Number.isFinite(timestamp)) return unavailable;
    if (net === 0) continue;

    raisedCents += net;
    if (!Number.isSafeInteger(raisedCents)) return unavailable;
    giftCount++;

    const consent = record.visibility;
    if (!consent?.feed) continue;
    if (!consent.publicId.trim() || publicIds.has(consent.publicId)) return unavailable;
    publicIds.add(consent.publicId);
    publicRows.push({
      timestamp,
      gift: {
        id: consent.publicId,
        displayName: consent.name?.trim() || 'Anonymous',
        amountCents: consent.amount ? net : null,
        receivedAt: consent.time ? new Date(timestamp).toISOString() : null,
      },
    });
  }

  // Keep undated public gifts in stable opaque-ID order to avoid exposing timing through feed position.
  const dated = publicRows.filter(row => row.gift.receivedAt !== null).sort((a, b) => b.timestamp - a.timestamp);
  const undated = publicRows.filter(row => row.gift.receivedAt === null).sort((a, b) => a.gift.id.localeCompare(b.gift.id));
  return {
    state: 'verified',
    goalCents: campaign.goalCents,
    raisedCents,
    giftCount,
    gifts: [...dated, ...undated].slice(0, publicLimit).map(row => row.gift),
  };
}
