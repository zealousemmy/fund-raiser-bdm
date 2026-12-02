export const campaign = { id: 'advance-the-mission', goalCents: 5000000, currency: 'USD', title: 'Advance the Mission. Impact the Nations.' } as const;
export type PublicGift = { id: string; displayName: string; amountCents: number | null; receivedAt: string | null };
export type GiftPage = { number: number; size: number; total: number; view: string; newestId: string | null; viewNewestId: string | null };
export type CampaignSnapshot = { state: 'unconfigured' | 'verified' | 'unavailable'; goalCents: number; raisedCents: number | null; giftCount: number | null; gifts: PublicGift[]; page?: GiftPage; demo?: true; maxSimulatedGifts?: number; asOf?: string };
export const unavailableSnapshot: CampaignSnapshot = {state:'unconfigured',goalCents:campaign.goalCents,raisedCents:null,giftCount:null,gifts:[]};
export function usd(cents:number) {return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(cents/100);}
