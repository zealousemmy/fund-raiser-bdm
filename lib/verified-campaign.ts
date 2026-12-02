import { unavailableSnapshot, type CampaignSnapshot } from './campaign';

// The verified adapter will return current totals and the ordered, consented
// public projection from its reconciled store. No source is connected yet.
export async function readVerifiedCampaign(): Promise<CampaignSnapshot> {
  return unavailableSnapshot;
}
