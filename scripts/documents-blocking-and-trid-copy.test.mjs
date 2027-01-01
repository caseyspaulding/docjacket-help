import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const DOCUMENTS_PAGE = 'docs/documents/audit-mode.mdx';
const CALCULATORS_PAGE = 'docs/transactions/deal-calculators.mdx';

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

describe('DocumentsBlockingAndTridCopyTests', () => {
  it('a: Documents Needed defines Blocking, where it is set and what it stops', async () => {
    const t = await readFile(DOCUMENTS_PAGE, 'utf8');
    const s = section(t, /what blocking means/i);
    assert.ok(s, 'has a "What Blocking means" section');
    assert.match(s, /required to close/i, 'says a blocking document is required to close');

    const set = section(s, /where you set it/i);
    assert.ok(set, 'has a part on where Blocking is set');
    assert.match(set, /Required Documents Lists/, 'names Required Documents Lists');
    assert.match(set, /Blocking/, 'names the Blocking checkbox on a list item');
    assert.match(set, /Playbook builder/, 'names the Playbook builder');
    assert.match(set, /Add required document/, 'says a row added on the deal is not blocking');

    const seen = section(s, /where you see it/i);
    assert.ok(seen, 'has a part on where Blocking shows');
    assert.match(seen, /\*\*Blocking\*\* chip/, 'names the Blocking chip on a row');
    assert.match(seen, /blocking\*\* chip/i, 'names the blocking count chip in the header');
    assert.match(seen, /Broker Review/, 'names Broker Review');

    const stops = section(s, /what it stops/i);
    assert.ok(stops, 'has a part on what Blocking stops');
    assert.match(stops, /High risk/, 'names High risk');
    assert.match(stops, /Approve File/, 'names Approve File');
    assert.match(stops, /cannot be approved/, 'says the file cannot be approved');
    assert.match(stops, /does not stop/i, 'says what it does not stop');
    assert.match(stops, /Closed/, 'says closing the deal is not stopped');
  });

  it('b: Deal calculators has a TRID Dates part that names Loan Estimate, Closing Disclosure and Earliest legal closing', async () => {
    const t = await readFile(CALCULATORS_PAGE, 'utf8');
    const s = section(t, /^#{1,6}\s+TRID Dates\b/i);
    assert.ok(s, 'has a TRID Dates section');
    assert.match(s, /Loan Estimate/);
    assert.match(s, /Closing Disclosure/);
    assert.match(s, /Earliest legal closing/);
    assert.match(s, /Application received/);
    assert.match(s, /Loan Estimate sent/);
    assert.match(s, /Closing Disclosure sent/);
    assert.match(s, /CD delivery method/);
    assert.match(s, /Planned closing date/);
    assert.match(s, /CD presumed received/i);
    assert.match(s, /Sundays/);
    assert.match(s, /federal holidays/);
    assert.match(s, /warning/i);
    assert.match(s, /does not work back/i, 'says it does not work backwards from the closing date');
  });
});
