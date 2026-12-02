import test from 'node:test';
import assert from 'node:assert/strict';
import { projectCampaign } from '../lib/ledger.ts';

const gift = (transactionId, overrides = {}) => ({
  source: 'provider',
  transactionId,
  campaignId: 'advance-the-mission',
  currency: 'USD',
  mode: 'live',
  status: 'confirmed',
  grossCents: 5000,
  refundedCents: 0,
  confirmedAt: '2026-11-30T12:00:00Z',
  receipt: null,
  visibility: null,
  ...overrides,
});

test('only confirmed campaign USD gifts count and exact duplicates count once', () => {
  const valid = gift('valid');
  const snapshot = projectCampaign([
    valid, { ...valid },
    gift('failed', { status: 'failed' }),
    gift('pending', { status: 'pending' }),
    gift('test', { mode: 'test' }),
    gift('other', { campaignId: 'general' }),
    gift('currency', { currency: 'CAD' }),
  ]);
  assert.equal(snapshot.raisedCents, 5000);
  assert.equal(snapshot.giftCount, 1);
});

test('refunds, reversals and verified offline receipts reconcile', () => {
  const snapshot = projectCampaign([
    gift('partial', { refundedCents: 1200 }),
    gift('refunded', { status: 'refunded' }),
    gift('reversed', { status: 'reversed' }),
    gift('fully', { refundedCents: 5000 }),
    gift('offline', { source: 'offline', receipt: { reference: 'receipt-1', verifiedBy: 'finance' } }),
    gift('unverified', { source: 'offline' }),
  ]);
  assert.equal(snapshot.raisedCents, 8800);
  assert.equal(snapshot.giftCount, 2);
});

test('public feed requires opt-in and preserves independent name, amount and time choices', () => {
  const visibility = { publicId: 'opaque', feed: true, name: null, amount: false, time: false };
  const snapshot = projectCampaign([
    gift('private-1', { visibility }),
    gift('private-2', { visibility: { ...visibility, publicId: 'private', feed: false } }),
    gift('private-3', { visibility: { ...visibility, publicId: 'open', name: 'Jordan', amount: true, time: true } }),
  ]);
  assert.deepEqual(snapshot.gifts, [
    { id: 'open', displayName: 'Jordan', amountCents: 5000, receivedAt: '2026-11-30T12:00:00.000Z' },
    { id: 'opaque', displayName: 'Anonymous', amountCents: null, receivedAt: null },
  ]);
});

test('unknown, conflicted and invalid data fail closed while a reconciled empty set is zero', () => {
  assert.equal(projectCampaign(null).raisedCents, null);
  assert.equal(projectCampaign([gift('same'), gift('same', { status: 'reversed' })]).state, 'unavailable');
  assert.equal(projectCampaign([gift('bad', { refundedCents: 6000 })]).state, 'unavailable');
  const offline = { source: 'offline', receipt: { reference: 'receipt-1', verifiedBy: 'finance' } };
  assert.equal(projectCampaign([gift('import-1', offline), gift('import-2', offline)]).state, 'unavailable');
  assert.equal(projectCampaign([]).raisedCents, 0);
});
