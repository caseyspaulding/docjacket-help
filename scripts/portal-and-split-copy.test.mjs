import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const SPLIT_PAGE = 'docs/ai-features/smart-document-splitting.mdx';
const PORTAL_PAGE = 'docs/client-portal/setting-up-the-portal.mdx';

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

function headingIndex(text, re) {
  return text.split('\n').findIndex((l) => /^#{1,6}\s/.test(l) && re.test(l));
}

describe('PortalAndSplitCopyTests', () => {
  it('a: splitting a PDF already on a deal comes before the upload route', async () => {
    const t = await readFile(SPLIT_PAGE, 'utf8');
    const onDeal = headingIndex(t, /split a document that's already in my transaction/i);
    const upload = headingIndex(t, /upload/i);
    assert.ok(onDeal >= 0, 'has a heading on splitting a PDF already on the deal');
    assert.ok(upload >= 0, 'has a heading for the upload route');
    assert.ok(onDeal < upload, 'the already-in-my-transaction section comes before the upload route');
  });

  it('a: the upload route is titled as uploading a new PDF into an existing deal', async () => {
    const t = await readFile(SPLIT_PAGE, 'utf8');
    const lines = t.split('\n');
    const uploadLine = lines.find((l) => /^#{2,3}\s/.test(l) && /upload/i.test(l));
    assert.ok(uploadLine, 'has a heading for the upload route');
    assert.match(uploadLine, /new PDF/i, 'the heading says a new PDF');
    assert.match(uploadLine, /existing deal/i, 'the heading says an existing deal');
    assert.ok(!lines.some((l) => /^#{1,6}\s+Splitting documents for a transaction you already have\s*$/.test(l)),
      'the upload route no longer carries the old heading');
  });

  it('b: the portal setup page says which colours change and that the background does not', async () => {
    const t = await readFile(PORTAL_PAGE, 'utf8');
    const branding = section(t, /^#{1,6}\s+Branding\s*$/i);
    assert.ok(branding, 'has a Branding section');
    const colors = section(branding, /colou?rs change/i);
    assert.ok(colors, 'has a part on which colours change');
    assert.match(colors, /Primary colou?r/i, 'names the primary color');
    assert.match(colors, /Accent colou?r/i, 'names the accent color');
    assert.match(colors, /background/i, 'mentions the background');
    assert.match(colors, /white/i, 'says the white stays');
    assert.match(colors, /gr[ae]y/i, 'says the grey stays');
    assert.match(colors, /does not change|doesn't change|stays the same|no setting/i, 'says the background cannot be changed');
  });
});
