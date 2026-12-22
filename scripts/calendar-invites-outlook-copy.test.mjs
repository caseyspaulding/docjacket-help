import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';

const INVITES = 'docs/calendar/calendar-invites.md';
const OUTLOOK = 'docs/integrations/microsoft-outlook.mdx';

async function docFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await docFiles(p)));
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

describe('CalendarInvitesOutlookCopyTests', () => {
  it('no page says invites are Google-only or that Outlook cannot send them', async () => {
    const stale = [
      /google calendar\*{0,2} only/i,
      /no outlook equivalent/i,
      /can't send \[?calendar invites/i,
      /organized from google calendar/i,
      /organizer needs a connected Google Calendar/i,
      /Connect a Google Calendar for each account/i,
    ];
    const bad = [];
    for (const f of await docFiles('docs')) {
      const text = await readFile(f, 'utf8');
      if (stale.some((re) => re.test(text))) bad.push(f);
    }
    assert.deepEqual(bad, []);
  });

  it('the invites page names both calendars and keeps the subscription feed for deadlines', async () => {
    const t = await readFile(INVITES, 'utf8');
    assert.match(t, /\*\*Google Calendar\*\* or \*\*Outlook Calendar\*\*/);
    assert.match(t, /Subscribe from any calendar/);
  });

  it('the Outlook page says invites can be sent and deadlines are not synced', async () => {
    const t = await readFile(OUTLOOK, 'utf8');
    assert.match(t, /send \[calendar invites\]/);
    assert.match(t, /does \*\*not\*\* put your closing dates, key dates, or tasks on your own Outlook calendar/);
  });

  it('the invites page states the two Outlook limits', async () => {
    const t = await readFile(INVITES, 'utf8');
    assert.match(t, /Outlook can't change an event without emailing guests/);
    assert.match(t, /stay on the old calendar/);
  });
});
