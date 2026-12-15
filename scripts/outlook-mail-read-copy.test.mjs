import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';

const READING = 'docs/integrations/outlook-mail-reading.mdx';
const ADMIN = 'docs/integrations/microsoft-365-admin-approval.mdx';
const GUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

async function docFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await docFiles(p)));
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

describe('OutlookMailReadCopyTests', () => {
  it('no page says Outlook is never read', async () => {
    // Same paragraph (a line), either order: "Outlook ... never read(s) your inbox" or the reverse.
    const never = "(does not|never|doesn't|do not|don't)( let \\w+)? reads? your (inbox|mail)";
    const a = new RegExp(`outlook[^\\n]{0,200}${never}`, 'i');
    const b = new RegExp(`${never}[^\\n]{0,200}outlook`, 'i');
    const bad = [];
    for (const f of await docFiles('docs')) {
      const text = await readFile(f, 'utf8');
      if (a.test(text) || b.test(text)) bad.push(f);
    }
    assert.deepEqual(bad, []);
  });

  it('the reading page exists, is read-only, names 30 days and links to the admin page', async () => {
    const t = await readFile(READING, 'utf8');
    assert.match(t, /never sends/i);
    assert.match(t, /30 days/);
    assert.match(t, /microsoft-365-admin-approval/);
  });

  it('Outlook reading is described as on by default, not as optional or off until turned on', async () => {
    const files = [
      READING,
      ADMIN,
      'docs/integrations/microsoft-outlook.mdx',
      'docs/getting-started/docjacket-faq.md',
    ];
    const stale = /optional and off|off until you turn|off until each person|only if you turn on email reading/i;
    const bad = [];
    for (const f of files) {
      if (stale.test(await readFile(f, 'utf8'))) bad.push(f);
    }
    assert.deepEqual(bad, []);
    const t = await readFile(READING, 'utf8');
    assert.match(t, /reads it by default/);
    assert.match(t, /Microsoft asks you on its own screen to approve reading your mail/);
    assert.match(t, /turn it off at any time/);
    const faq = await readFile('docs/getting-started/docjacket-faq.md', 'utf8');
    assert.match(faq, /reads an Outlook inbox by default once you approve Microsoft's permission screen/);
  });

  it('the admin page has both routes and exactly one GUID, the client ID', async () => {
    const t = await readFile(ADMIN, 'utf8');
    assert.match(t, /adminconsent\?client_id=/);
    assert.match(t, /Grant admin consent/);
    assert.match(t, /Admin consent requests/);
    assert.deepEqual([...new Set(t.match(GUID) ?? [])], ['401fc9d0-7b0c-48d8-8691-992b8340fff2']);
  });
});
