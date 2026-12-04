import test from 'node:test';
import assert from 'node:assert/strict';
import { demoSnapshot } from '../lib/demo.ts';
import { parseUsdAmount, presetDollars } from '../lib/amount.ts';

test('demo totals reconcile to the deterministic fictional gifts', () => {
  const snapshot = demoSnapshot();
  assert.deepEqual(snapshot, demoSnapshot());
  assert.equal(snapshot.demo, true);
  assert.equal(snapshot.gifts.length, 186);
  assert.equal(new Set(snapshot.gifts.map(gift => gift.id)).size, 186);
  assert.equal(snapshot.giftCount, snapshot.gifts.length);
  assert.equal(snapshot.raisedCents, snapshot.gifts.reduce((sum, gift) => sum + gift.amountCents, 0));
  assert.equal(snapshot.raisedCents, 6_845_000);
  assert.equal(snapshot.goalCents - snapshot.raisedCents, 18_155_000);
  assert.equal((snapshot.raisedCents / snapshot.goalCents * 100).toFixed(2), '27.38');
  assert(snapshot.gifts.some(gift => gift.displayName === 'Anonymous'));
  assert(snapshot.gifts.some(gift => gift.displayName !== 'Anonymous'));
  assert(snapshot.gifts.every(gift => Date.parse(gift.receivedAt) < Date.parse(snapshot.asOf)));
  assert(snapshot.gifts.every((gift, index) => index === 0 || gift.receivedAt < snapshot.gifts[index - 1].receivedAt));
  assert.deepEqual(snapshot.gifts.slice(0, 15).map(gift => [gift.displayName, gift.amountCents / 100]), [
    ['James & Elizabeth M.', 7500], ['Anonymous', 500], ['Daniel Williams', 1000],
    ['Grace A.', 250], ['Michael Johnson', 750], ['Sarah Thompson', 100],
    ['Anonymous', 25000], ['Samuel O.', 300], ['Rebecca Mitchell', 150],
    ['David & Mary K.', 6000], ['Anonymous', 50], ['Joseph Anderson', 500],
    ['Esther B.', 200], ['Jonathan Smith', 11500], ['Anonymous', 100],
  ]);
});

test('giving amount parsing preserves cents and rejects ambiguous checkout amounts', () => {
  for (const dollars of presetDollars) assert.equal(parseUsdAmount(String(dollars)), dollars * 100);
  assert.equal(parseUsdAmount(' 123.45 '), 12345);
  assert.equal(parseUsdAmount('1.2'), 120);
  for (const invalid of ['', '0', '0.00', '-50', '10.001', '1e3', '10abc', 'Infinity', '1000000000']) {
    assert.equal(parseUsdAmount(invalid), null);
  }
});

test('gift pagination covers all fixtures in order with six rows and stable historical pages', async () => {
  const { paginateGifts, pageNumbers, positiveInteger } = await import('../lib/gift-page.ts');
  const base = demoSnapshot();
  const all = Array.from({ length: 31 }, (_, index) => paginateGifts(base, base.gifts, index + 1, '0'));
  assert(all.every(snapshot => snapshot.gifts.length === 6 && snapshot.page.total === 186));
  assert.deepEqual(all.flatMap(snapshot => snapshot.gifts), base.gifts);
  const fresh = demoSnapshot(1);
  const first = paginateGifts(fresh, fresh.gifts, 1, '1');
  assert.equal(first.gifts[0].id, 'demo-simulated-1');
  assert.equal(first.raisedCents, 6_857_500);
  assert.equal(first.giftCount, 187);
  const historical = paginateGifts(fresh, base.gifts, 2, '0');
  assert.deepEqual(historical.gifts, all[1].gifts);
  assert.equal(historical.page.viewNewestId, base.gifts[0].id);
  assert.equal(historical.page.newestId, first.gifts[0].id);
  assert.deepEqual(pageNumbers(15, 31), [1, 'ellipsis-14', 14, 15, 16, 'ellipsis-31', 31]);
  assert.equal(positiveInteger('-1', 0, 50), 0);
  assert.equal(positiveInteger('5000', 0, 50), 50);
});
