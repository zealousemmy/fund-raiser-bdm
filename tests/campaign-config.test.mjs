import test from 'node:test';
import assert from 'node:assert/strict';
import { readCampaignConfig } from '../lib/campaign-config.ts';

const demo = { BDM_CAMPAIGN_MODE: 'demo', BDM_PAYMENTS_ENABLED: 'false' };

test('production-compiled previews show demo data with local simulation disabled', () => {
  assert.deepEqual(readCampaignConfig({ ...demo, NODE_ENV: 'production', VERCEL_ENV: 'preview' }), {
    mode: 'demo',
    simulationEnabled: false,
  });
  assert.equal(readCampaignConfig({ ...demo, NODE_ENV: 'development' }).simulationEnabled, true);
});

test('production, missing settings and conflicting payment settings cannot enable demo mode', () => {
  for (const env of [
    { ...demo, VERCEL_ENV: 'production', NODE_ENV: 'development' },
    { ...demo, NODE_ENV: 'production' },
    { ...demo, VERCEL: '1', NODE_ENV: 'development' },
    { ...demo, VERCEL_ENV: 'preview', BDM_PAYMENTS_ENABLED: 'true' },
    { BDM_CAMPAIGN_MODE: 'demo', VERCEL_ENV: 'preview' },
    { ...demo, BDM_CAMPAIGN_MODE: 'invalid', VERCEL_ENV: 'preview' },
    {},
  ]) {
    assert.deepEqual(readCampaignConfig(env), { mode: 'unconfigured', simulationEnabled: false });
  }
});

test('live configuration selects the verified source on preview and production', () => {
  for (const environment of ['preview', 'production']) {
    assert.deepEqual(readCampaignConfig({
      BDM_CAMPAIGN_MODE: 'live',
      BDM_PAYMENTS_ENABLED: 'false',
      VERCEL_ENV: environment,
    }), { mode: 'live', simulationEnabled: false });
  }
});
