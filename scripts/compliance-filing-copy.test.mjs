import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const PAGE = 'docs/documents/send-to-compliance.mdx';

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

async function bullet(re) {
  const s = section(await readFile(PAGE, 'utf8'), /what works today/i);
  assert.ok(s, 'has a "What works today" section');
  const line = s.split('\n').find((l) => re.test(l));
  assert.ok(line, `"What works today" has a line matching ${re}`);
  return line;
}

describe('ComplianceFilingCopyTests', () => {
  it('a: says what Sofia does on BoldTrail and other websites', async () => {
    const line = await bullet(/^- \*\*BoldTrail and other websites/);
    assert.match(line, /website you sign in to/i);
    assert.match(line, /details and people/i);
    assert.match(line, /doesn't upload documents/i);
    assert.match(line, /hasn't completed a BoldTrail file from start to finish/i);
    const s = section(await readFile(PAGE, 'utf8'), /who can use it/i);
    assert.match(s, /pilot/i);
    assert.match(s, /paid plan/i);
    assert.match(s, /contact support/i);
  });

  it('b: says SkySlope has been used on real files and often leaves details', async () => {
    const line = await bullet(/^- \*\*SkySlope\*\*/);
    assert.match(line, /has worked on real files/i);
    assert.match(line, /often leaves details for you to finish/i);
  });

  it('c: says the KW Command steps have not been tried on a real file', async () => {
    const line = await bullet(/^- \*\*KW Command\*\*/);
    assert.match(line, /haven't been tried on a real file/i);
  });

  it('d: says which systems the bundle is for, and that KW Command is a ZIP', async () => {
    const s = section(await readFile(PAGE, 'utf8'), /download or email a bundle/i);
    assert.ok(s, 'has a bundle section');
    assert.match(s, /bundle is for dotloop, SkySlope and KW Command only/i);
    assert.match(s, /KW Command[^.]*ZIP download only/i);
  });

  it('no longer says SkySlope steps have not been tried on real files', async () => {
    const t = await readFile(PAGE, 'utf8');
    assert.doesNotMatch(t, /haven't been tried on real files/i);
    assert.doesNotMatch(t, /SkySlope\*\* and \*\*KW Command\*\* are early/);
  });
});
