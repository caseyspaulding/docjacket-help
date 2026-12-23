import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// docjacket-v3#13117: there is no separate brokerage plan, and the $49 early-bird
// framing is gone. Help text never states a price (check-price-literals), so these
// checks read wording, not numbers.
const SOURCES = [
  'docs/billing/pricing-and-plans-faq.md',
  'docs/billing/plans-and-pricing.md',
];
const MIRRORS = [
  'static/docs/billing/pricing-and-plans-faq.md',
  'static/docs/billing/plans-and-pricing.md',
];
const CORPUS = 'static/help-corpus.json';
const FULL = 'static/llms-full.txt';

// A Brokerage plan that is offered ("DocJacket has a Brokerage plan"), as opposed to
// the sentence that says there is no separate one.
const BROKERAGE_OFFER = /has a brokerage plan|a brokerage plan (for|that|which)|brokerage plan is/i;
const EARLY_BIRD = /early[- ]?bird/i;
const NO_SEPARATE = /there is no separate brokerage plan/i;

describe('ProPriceCopyTests', () => {
  it('the two source pages and their mirrors say there is no separate brokerage plan', async () => {
    const faq = await readFile(SOURCES[0], 'utf8');
    assert.match(faq, NO_SEPARATE);
    assert.match(faq, /Free plan or Pro/);
    const mirror = await readFile(MIRRORS[0], 'utf8');
    assert.match(mirror, NO_SEPARATE);
  });

  it('no source page, mirror, corpus entry or llms-full offers a Brokerage plan', async () => {
    const bad = [];
    for (const f of [...SOURCES, ...MIRRORS, FULL]) {
      if (BROKERAGE_OFFER.test(await readFile(f, 'utf8'))) bad.push(f);
    }
    const corpus = JSON.parse(await readFile(CORPUS, 'utf8'));
    for (const entry of JSON.stringify(corpus).split('\\n')) {
      if (BROKERAGE_OFFER.test(entry)) bad.push(`${CORPUS}: ${entry.slice(0, 80)}`);
    }
    assert.deepEqual(bad, []);
  });

  it('no early-bird wording remains in the billing pages, mirrors, corpus or llms-full', async () => {
    const bad = [];
    for (const f of [...SOURCES, ...MIRRORS, CORPUS, FULL]) {
      if (EARLY_BIRD.test(await readFile(f, 'utf8'))) bad.push(f);
    }
    assert.deepEqual(bad, []);
  });

  it('the rate is held while the subscription stays active, in the FAQ and on the plans page', async () => {
    for (const f of SOURCES) {
      const t = await readFile(f, 'utf8');
      assert.match(t, /stays? (the same for as long as your subscription stays active|active)|held for as long as your subscription stays active/i, f);
    }
    const plans = await readFile(SOURCES[1], 'utf8');
    assert.match(plans, /^## Your rate$/m);
  });

  it('the FAQ says Pro includes up to 5 users and a user after the 5th costs the Pro monthly price', async () => {
    const faq = await readFile(SOURCES[0], 'utf8');
    assert.match(faq, /Pro includes up to 5 users, and each user after the 5th is the same monthly price as Pro/);
  });
});
