import test from 'node:test';
import assert from 'node:assert/strict';
import { readCampaignConfig } from '../lib/campaign-config.ts';
import { checkDemoAccess } from '../lib/demo-access.ts';

const demo = { BDM_CAMPAIGN_MODE: 'demo', BDM_PAYMENTS_ENABLED: 'false' };
const hosted = {
  ...demo,
  BDM_DEMO_HOSTNAME: 'fundraiser-bdm-host.vercel.app',
  BDM_DEMO_PASSWORD: 'test-only-password-for-demo-access',
  NODE_ENV: 'production',
};

test('hosted demo is explicit and independent of the Vercel deployment target', () => {
  for (const VERCEL_ENV of ['production', 'preview', undefined]) {
    const config = readCampaignConfig({ ...hosted, VERCEL_ENV });
    assert.equal(config.mode, 'demo');
    assert.equal(config.simulationEnabled, false);
  }
  assert.equal(readCampaignConfig({ ...demo, NODE_ENV: 'development' }).simulationEnabled, true);
});

test('missing, invalid and conflicting settings fail closed', () => {
  for (const env of [
    { ...demo, VERCEL_ENV: 'preview' },
    { ...hosted, BDM_DEMO_PASSWORD: '' },
    { ...hosted, BDM_DEMO_PASSWORD: 'short' },
    { ...hosted, BDM_DEMO_HOSTNAME: 'give.bibledavids.org' },
    { ...hosted, BDM_DEMO_HOSTNAME: 'https://fundraiser-bdm-host.vercel.app' },
    { ...hosted, BDM_PAYMENTS_ENABLED: 'true' },
    { ...hosted, BDM_PAYMENTS_ENABLED: undefined },
    { ...hosted, BDM_CAMPAIGN_MODE: 'invalid' },
    {},
  ]) {
    assert.deepEqual(readCampaignConfig(env), { mode: 'unconfigured', simulationEnabled: false });
  }
});

test('local development defaults to demo and restricts access to loopback on any port', () => {
  const env = { NODE_ENV: 'development' };
  const config = readCampaignConfig(env);
  assert.deepEqual(config, { mode: 'demo', simulationEnabled: true });
  for (const host of ['localhost', 'localhost:3090', '127.0.0.1:3001']) {
    assert.equal(checkDemoAccess(new Request(`http://${host}`, { headers: { host } }), config), null);
  }
  for (const host of ['give.bibledavids.org', 'localhost.example.com', '192.168.1.2:3000']) {
    assert.equal(checkDemoAccess(new Request(`http://${host}`, { headers: { host } }), config).status, 404);
  }
  assert.equal(readCampaignConfig({ ...env, BDM_CAMPAIGN_MODE: 'live' }).mode, 'live');
  assert.equal(readCampaignConfig({ ...env, BDM_PAYMENTS_ENABLED: 'true' }).mode, 'unconfigured');
  assert.equal(readCampaignConfig({ ...env, VERCEL: '1' }).mode, 'unconfigured');
  assert.equal(readCampaignConfig({ ...env, VERCEL_ENV: 'preview' }).mode, 'unconfigured');
  assert.equal(readCampaignConfig({ NODE_ENV: 'production' }).mode, 'unconfigured');
});

test('live selects the verified source even when unused demo settings are present', () => {
  assert.deepEqual(readCampaignConfig({ ...hosted, BDM_CAMPAIGN_MODE: 'live' }), {
    mode: 'live',
    simulationEnabled: false,
  });
});

test('hosted demo requires the configured hostname and matching Basic credentials', () => {
  const config = readCampaignConfig(hosted);
  const request = (host, credential) => new Request('https://example.com/api/campaign', {
    headers: { host, ...(credential ? { authorization: 'Basic ' + Buffer.from(credential).toString('base64') } : {}) },
  });
  const signedOut = checkDemoAccess(request(hosted.BDM_DEMO_HOSTNAME), config);
  assert.equal(signedOut.status, 401);
  assert.match(signedOut.headers.get('www-authenticate'), /^Basic /);
  assert.match(signedOut.headers.get('cache-control'), /no-store/);
  assert.match(signedOut.headers.get('x-robots-tag'), /noindex/);
  assert.equal(checkDemoAccess(request(hosted.BDM_DEMO_HOSTNAME, 'leadership:wrong'), config).status, 401);
  const valid = 'leadership:' + hosted.BDM_DEMO_PASSWORD;
  assert.equal(checkDemoAccess(request('give.bibledavids.org', valid), config).status, 404);
  assert.equal(checkDemoAccess(request(hosted.BDM_DEMO_HOSTNAME, valid), config), null);
});
