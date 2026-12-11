import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {findPlanNameProblems} from './check-plan-name.mjs';

const BILLING = 'docs/billing/upgrading-to-professional.md';

describe('PlanNameCheckTests', () => {
  it('flags "Upgrade to Professional" in billing pages', () => {
    assert.equal(findPlanNameProblems('Click **Upgrade to Professional**.', BILLING).length, 1);
  });
  it('flags any capitalised Professional in billing pages', () => {
    assert.equal(findPlanNameProblems('the Professional way', 'docs/billing/index.md').length, 1);
  });
  it('flags "Professional plan" outside billing', () => {
    assert.equal(findPlanNameProblems('the Professional plan', 'docs/getting-started/x.md').length, 1);
  });
  it('flags "upgrade to Professional" outside billing', () => {
    assert.equal(findPlanNameProblems('You can upgrade to the Professional', 'docs/getting-started/x.md').length, 1);
  });
  it('allows the role category, plan_key and signature layout outside billing', () => {
    assert.equal(findPlanNameProblems('Professional (Agents)', 'docs/contacts/contact-roles.md').length, 0);
    assert.equal(findPlanNameProblems('{"plan_key": "professional"}', 'docs/ai-access/tool-catalog.mdx').length, 0);
    assert.equal(findPlanNameProblems('**Professional** — name and title', 'docs/templates/email-signatures.md').length, 0);
  });
  it('billing pages no longer call the paid plan Professional', async () => {
    for (const f of [BILLING, 'docs/billing/index.md']) {
      assert.deepEqual(findPlanNameProblems(await readFile(f, 'utf8'), f), []);
    }
  });
  it('the index links the upgrading page as "Upgrading to Pro" at the same path', async () => {
    const index = await readFile('docs/billing/index.md', 'utf8');
    assert.match(index, /\[Upgrading to Pro\]\(\.\/upgrading-to-professional\.md\)/);
  });
  it('the generated mirror carries the new wording', async () => {
    const mirror = await readFile('static/docs/billing/upgrading-to-professional.md', 'utf8');
    assert.match(mirror, /Upgrade to Pro\b/);
    assert.doesNotMatch(mirror, /Professional/);
  });
});

describe('DealLimitFaqTests', () => {
  it('the FAQ states the Cancelled-deal rule', async () => {
    const faq = await readFile('docs/billing/pricing-and-plans-faq.md', 'utf8');
    assert.match(faq, /Cancelled/);
    assert.match(faq, /does not free a slot/);
  });
  it('the upgrading page does not say the cap counts open deals', async () => {
    const page = await readFile(BILLING, 'utf8');
    assert.doesNotMatch(page, /you can have open/);
  });
});
