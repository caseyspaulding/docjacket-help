import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';

// Sofia puts an upload that plainly matches one open Documents Needed row on that row. The pages that
// explain uploads must say when she does, that any other file waits for a person, and how to undo it.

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

const PAGES = [
  'docs/documents/audit-mode.mdx',
  'docs/documents/uploading-documents.mdx',
  'docs/templates/required-documents-lists.md',
];

describe('UploadsFillRowsCopyTests', () => {
  for (const f of PAGES) {
    it(`${f} says when Sofia files, what stays off the checklist and how to undo it`, async () => {
      const text = await readFile(f, 'utf8');
      assert.match(text, /plainly matches one (open row|of the new rows), and no other file or row fits, Sofia puts it on that row/);
      assert.match(text, /off the checklist until you confirm a suggested match or link/);
      assert.match(text, /untick \*\*Received\*\*/);
    });
  }

  it('the uploading page says which files and deals, and when she leaves the row alone', async () => {
    const text = await readFile('docs/documents/uploading-documents.mdx', 'utf8');
    assert.match(text, /PDF files on open deals/);
    assert.match(text, /A file that arrives by email is not put on a row this way/);
    assert.match(text, /told Sofia to ask first before she changes \*\*Documents Needed\*\*/);
  });

  it('no page says an upload is never filed by itself', async () => {
    assert.deepEqual(await filesSaying(/general upload button[^.\n]*(is not linked to a row|is only suggested)/i), []);
    assert.deepEqual(await filesSaying(/never marks a row complete/i), []);
    assert.deepEqual(await filesSaying(/no setting that marks (a|an) (document check|Documents Needed row|row)/i), []);
    assert.deepEqual(await filesSaying(/one thing does file without a click/i), []);
  });
});
