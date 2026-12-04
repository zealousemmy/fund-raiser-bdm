import { campaign, type CampaignSnapshot } from './campaign.ts';

// Fictional gifts in newest-first order. The reference clock stays fixed across refreshes.
const recent = [
  ['James & Elizabeth M.', 7500, 12],
  ['Anonymous', 500, 38],
  ['Daniel Williams', 1000, 74],
  ['Grace A.', 250, 119],
  ['Michael Johnson', 750, 207],
  ['Sarah Thompson', 100, 286],
  ['Anonymous', 25000, 403],
  ['Samuel O.', 300, 627],
  ['Rebecca Mitchell', 150, 891],
  ['David & Mary K.', 6000, 1328],
  ['Anonymous', 50, 1487],
  ['Joseph Anderson', 500, 1740],
  ['Esther B.', 200, 2014],
  ['Jonathan Smith', 11500, 2340],
  ['Anonymous', 100, 2745],
] as const;

const anchor = Date.UTC(2026, 10, 30, 12);
const olderAmounts = [[70, 50], [40, 75], [40, 100], [20, 175], [1, 550]]
  .flatMap(([count, dollars]) => Array<number>(count).fill(dollars));
const fictionalNames = ['Alex R.', 'Morgan C.', 'Jordan V.', 'Taylor P.', 'Avery N.', 'Anonymous'];

export const maxSimulatedGifts = 50;

export function demoSnapshot(simulated = 0): CampaignSnapshot {
  const older = olderAmounts.map((_, index) => [
    fictionalNames[index % fictionalNames.length],
    olderAmounts[index * 47 % olderAmounts.length],
    3020 + index * 183 + (index * 31 % 120),
  ] as const);
  const original = [...recent, ...older].map(([displayName, dollars, minutesAgo], index) => ({
    id: `demo-${index + 1}`,
    displayName,
    amountCents: dollars * 100,
    receivedAt: new Date(anchor - minutesAgo * 60_000).toISOString(),
  }));
  const additions = Array.from({ length: simulated }, (_, index) => ({
    id: `demo-simulated-${index + 1}`,
    displayName: index % 2 ? 'Anonymous' : 'Fictional Contributor',
    amountCents: 12500,
    receivedAt: new Date(anchor + (index + 1) * 60_000).toISOString(),
  })).reverse();
  const gifts = [...additions, ...original];
  return {
    state: 'verified',
    demo: true,
    asOf: new Date(anchor + simulated * 60_000).toISOString(),
    goalCents: campaign.goalCents,
    raisedCents: gifts.reduce((sum, gift) => sum + gift.amountCents, 0),
    giftCount: gifts.length,
    gifts,
  };
}
