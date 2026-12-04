import { campaign } from '../lib/campaign.ts';
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('payment endpoint fails closed',()=>{assert.match(read('app/api/campaign/route.ts'),/json\(unavailableSnapshot/);assert.match(read('lib/campaign.ts'),/raisedCents:null/)});
test('campaign goal is 250000 USD in cents', () => {
  assert.equal(campaign.goalCents, 25_000_000);
  assert.equal(campaign.currency, 'USD');
});
test('preview is not indexable',()=>assert.match(read('app/layout.tsx'),/index:\s*false/));
