import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readdir, readFile} from 'node:fs/promises';

const EDITOR_PAGE = 'docs/templates/transaction-playbooks.md';
const BUILDER_PAGE = 'docs/templates/build-a-playbook-with-ai.md';

// The text of the section that starts at the first heading matching `re`, up to the next heading of the same or higher level.
function section(text, re) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => /^#{1,6}\s/.test(l) && re.test(l));
  if (start < 0) return null;
  const level = lines[start].match(/^(#+)/)[1].length;
  const out = [];
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(#+)\s/);
    if (m && m[1].length <= level) break;
    out.push(lines[i]);
  }
  return out.join('\n');
}

describe('PlaybookTaskEditingCopyTests', () => {
  it('a: the editor page says how to delete a task', async () => {
    const t = await readFile(EDITOR_PAGE, 'utf8');
    const s = section(t, /delete a task/i);
    assert.ok(s, 'has a "Delete a task" section');
    assert.ok(s.includes('**Delete task**'), 'names the Delete task button');
    assert.match(s, /trash/i, 'names the trash icon on the row');
    assert.match(s, /DocJacket Playbook[^.]*(copy|duplicate)|(copy|duplicate)[^.]*DocJacket Playbook/i, 'a DocJacket Playbook must be copied first');
    assert.match(s, /subtasks?[^.]*(deleted|removed|deletes|removes)|(deletes|removes)[^.]*subtasks?/i, 'subtasks are deleted too');
    assert.match(s, /build-a-playbook-with-ai/, 'links to the builder page');
  });

  it('b: the builder page says how to change many tasks at once', async () => {
    const t = await readFile(BUILDER_PAGE, 'utf8');
    const s = section(t, /many tasks at once/i);
    assert.ok(s, 'has a "many tasks at once" section');
    assert.match(s, /phase/i, 'mentions phase');
    assert.match(s, /role|assign/i, 'mentions role or assign');
    assert.match(s, /one step/i, 'says it changes them in one step');
    const editor = await readFile(EDITOR_PAGE, 'utf8');
    assert.match(editor, /many tasks at once/i, 'the editor page points to the builder for this');
  });

  it('c: the builder page says how to split a Playbook and copy tasks', async () => {
    const t = await readFile(BUILDER_PAGE, 'utf8');
    const s = section(t, /split/i);
    assert.ok(s, 'has a "Split" section');
    assert.match(s, /\*\*Duplicate\*\*/, 'starts from a duplicate');
    assert.match(s, /remove/i, 'removes what does not belong');
    assert.match(s, /copy[^.]*(tasks|phases)/i, 'asks the assistant to copy tasks or phases');
  });

  it('neither page claims a task multi-select in the Playbook editor', async () => {
    for (const page of [EDITOR_PAGE, BUILDER_PAGE]) {
      const t = await readFile(page, 'utf8');
      assert.doesNotMatch(t, /select (several|multiple) tasks/i, `${page} claims a task multi-select`);
    }
  });
});

describe('KeyDateOrderCopyTests', () => {
  const RECALC_PAGE = 'docs/transactions/recalculating-deadlines.mdx';
  const KEY_DATES_PAGE = 'docs/transactions/key-dates-and-financials.mdx';

  it('a: the recalculating page says a new deal follows the Playbook order, and names Sort by date', async () => {
    const s = section(await readFile(RECALC_PAGE, 'utf8'), /chronological order/i);
    assert.ok(s, 'has the "chronological order" section');
    assert.match(s, /order saved in the Playbook/);
    assert.match(s, /fitted in by date/);
    assert.ok(s.includes('**Sort by date**'), 'names the Sort by date button');
    for (const name of await readdir('docs', {recursive: true})) {
      if (!/\.mdx?$/.test(name)) continue;
      assert.doesNotMatch(await readFile(`docs/${name}`, 'utf8'), /puts the dates it adds in date order/, name);
    }
  });

  it('b: the key dates page says the same', async () => {
    const s = section(await readFile(KEY_DATES_PAGE, 'utf8'), /isn't in date order/i);
    assert.ok(s, 'has the "isn\'t in date order" section');
    assert.match(s, /order saved in the Playbook/);
    assert.match(s, /fitted in by date/);
    assert.ok(s.includes('**Sort by date**'), 'names the Sort by date button');
  });

  it('c: both pages say dates keep their day when the date they count from is removed', async () => {
    const recalc = section(await readFile(RECALC_PAGE, 'utf8'), /remove a date that others count from/i);
    assert.ok(recalc, 'has a section on removing a date');
    assert.match(recalc, /keep the day they had/);
    assert.ok(recalc.includes('**Missing anchor**'), 'names the badge');
    const line = (await readFile(KEY_DATES_PAGE, 'utf8')).split('\n').find((l) => l.startsWith('- **Missing anchor**'));
    assert.ok(line, 'explains Missing anchor');
    assert.match(line, /was removed/);
    assert.match(line, /keeps the day it had/);
  });
});
