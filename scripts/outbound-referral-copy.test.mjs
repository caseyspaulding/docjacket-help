import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const PAGE = 'docs/transactions/track-an-outbound-referral.md';
const INDEX = 'docs/transactions/index.mdx';

describe('OutboundReferralCopyTests', () => {
  it('the page exists and names the statuses, fields and document type', async () => {
    const t = await readFile(PAGE, 'utf8');
    for (const name of [
      'Referral Sent',
      'Awaiting Commission',
      'Referral Fee Amount',
      'Referral Fee Received',
      'Referral Agreement',
    ]) {
      assert.ok(t.includes(name), `page names ${name}`);
    }
  });

  it('the page uses the exact UI strings from the app', async () => {
    const t = await readFile(PAGE, 'utf8');
    for (const label of [
      '**Add Status**',
      '**Add Custom Field**',
      '**Add Document Type**',
      '**Repeat**',
      '**Every 2 weeks**',
    ]) {
      assert.ok(t.includes(label), `page names ${label}`);
    }
  });

  it('the page warns that Commission Amount is reserved', async () => {
    const t = await readFile(PAGE, 'utf8');
    assert.match(t, /Commission Amount/);
    assert.match(t, /built-in/i);
    assert.match(t, /refuses|refused|cannot create|can't create/i);
  });

  it('the page says a Closed status ends the repeating follow-up', async () => {
    const t = await readFile(PAGE, 'utf8');
    assert.match(t, /Closed status[^\n]{0,200}ends[^\n]{0,80}follow-up/i);
    assert.match(t, /Open status/);
  });

  it('the page states its limits and promises nothing DocJacket does not do', async () => {
    const t = await readFile(PAGE, 'utf8');
    assert.match(t, /no separate deal type/i);
    assert.match(t, /no fee ledger/i);
    assert.match(t, /shared by every deal/i);
    assert.match(t, /no total|no report/i);
    // "ledger" appears only inside "no fee ledger".
    const ledgers = t.match(/ledger/gi) ?? [];
    const allowed = t.match(/no fee ledger/gi) ?? [];
    assert.equal(ledgers.length, allowed.length);
    // No price literal, no offer of a call.
    assert.doesNotMatch(t, /\$\s?\d/);
    assert.doesNotMatch(t, /\b(book a call|schedule a call|hop on a call|zoom)\b/i);
  });

  it('the built-in Referral Fee box is described as not used here', async () => {
    const t = await readFile(PAGE, 'utf8');
    assert.match(t, /Referral Fee/);
    assert.match(t, /incoming referral/i);
  });

  it('the Referral Fee bullet says where the box is', async () => {
    const t = await readFile(PAGE, 'utf8');
    for (const label of ['**Edit**', '**Details**', '**Listing Details**', '**Financial Summary**']) {
      assert.ok(t.includes(label), `page names ${label}`);
    }
  });

  it('the transactions index links to the page', async () => {
    const t = await readFile(INDEX, 'utf8');
    assert.match(t, /\(\.\/track-an-outbound-referral\.md\)/);
  });
});
