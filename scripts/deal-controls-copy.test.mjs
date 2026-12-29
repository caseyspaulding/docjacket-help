import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';

// Buttons and pages the help names must be the ones on a deal today. A copy of a renamed label can
// still exist in the app's code (a listing keeps Generate Timeline), so pin the wording here.

async function docFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await docFiles(p)));
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

async function filesSaying(pattern) {
  const bad = [];
  for (const f of await docFiles('docs')) {
    if (pattern.test(await readFile(f, 'utf8'))) bad.push(f);
  }
  return bad;
}

const PLAYBOOK_PAGES = [
  'docs/calendar/anchor-dates.md',
  'docs/calendar/timeline-templates.mdx',
  'docs/tasks/creating-tasks.mdx',
  'docs/tasks/index.mdx',
  'docs/tasks/task-templates.mdx',
  'docs/templates/index.mdx',
  'docs/templates/timeline-templates.md',
  'docs/transactions/transaction-overview.mdx',
];

// Pages that walk through the steps or compare the two ways in, so they also cover a deal that has a Playbook.
const SECOND_PLAYBOOK_PAGES = [
  'docs/calendar/timeline-templates.mdx',
  'docs/tasks/creating-tasks.mdx',
  'docs/tasks/task-templates.mdx',
];

const REVIEW_PAGES = [
  'docs/ai-features/contract-extraction.mdx',
  'docs/getting-started/importing-deals-from-skyslope.mdx',
  'docs/operations/extraction-review.md',
];

describe('DealControlsCopyTests', () => {
  it('no page tells anyone to use Generate Timeline on a deal', async () => {
    assert.deepEqual(await filesSaying(/generate timeline/i), []);
  });

  it('the Playbook pages name Apply Playbook', async () => {
    for (const f of PLAYBOOK_PAGES) {
      assert.match(await readFile(f, 'utf8'), /Apply Playbook/, f);
    }
  });

  it('the pages with steps name Add another Playbook for a deal that has one', async () => {
    for (const f of SECOND_PLAYBOOK_PAGES) {
      assert.match(await readFile(f, 'utf8'), /\*\*Add another Playbook\*\*/, f);
    }
  });

  it('the contract review pages say Create deal', async () => {
    for (const f of REVIEW_PAGES) {
      const t = await readFile(f, 'utf8');
      assert.match(t, /Create deal/, f);
      assert.doesNotMatch(t, /Create Transaction/, f);
    }
  });

  it('no page says every key date on the deal stays when a Playbook is added', async () => {
    assert.deepEqual(await filesSaying(/key dates already on the deal keep their dates/i), []);
    const t = await readFile('docs/templates/timeline-templates.md', 'utf8');
    assert.match(t, /Already on this deal · this Playbook recalculates it to/);
  });

  it('Calendar invites is reached from Key Dates on the Overview tab', async () => {
    const t = await readFile('docs/calendar/calendar-invites.md', 'utf8');
    assert.doesNotMatch(t, /Key Dates\*{0,2} tab/);
    assert.match(t, /\*\*Overview\*\* tab/);
  });

  it('the File Library path names its Settings group', async () => {
    const t = await readFile('docs/documents/signature-requests.mdx', 'utf8');
    assert.match(t, /Settings › Emails & Alerts › File Library/);
    assert.doesNotMatch(t, /Settings › File Library/);
  });

  it('no page says that Add Playbook on the Tasks tab adds tasks only', async () => {
    assert.deepEqual(await filesSaying(/task-focused|saved task workflow|Select one or more Playbooks/i), []);
    for (const f of ['docs/calendar/timeline-templates.mdx', 'docs/tasks/creating-tasks.mdx']) {
      assert.match(await readFile(f, 'utf8'), /opens the same window/, f);
    }
  });

  it('no page names the old contacts export or group review buttons', async () => {
    assert.deepEqual(await filesSaying(/Export Selected|Review Merged Results/), []);
  });
});
