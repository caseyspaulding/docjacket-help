import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read = (p) => readFile(p, 'utf8');

describe('AskAiHelpGapCopyTests', () => {
  it('smart-fields lists the Utility Providers field and says it prints nothing when the card is empty', async () => {
    const t = await read('docs/templates/smart-fields.md');
    assert.match(t, /\{\{utility_providers\}\}/);
    assert.match(t, /one line per provider/i);
    assert.match(t, /nothing[^\n]{0,80}empty|empty[^\n]{0,80}nothing/i);
  });

  it('signature-requests explains Place fields and the Place signing fields screen', async () => {
    const t = await read('docs/documents/signature-requests.mdx');
    assert.match(t, /\*\*Place fields\*\*/);
    assert.match(t, /Place signing fields/);
    assert.match(t, /Signer 1/);
    assert.match(t, /Signer 2/);
    for (const tool of ['Signature', 'Initials', 'Date signed', 'Text']) {
      assert.ok(t.includes(`**${tool}**`), `names the ${tool} tool`);
    }
  });

  it('timeline-templates names the star control that marks a Playbook as the default', async () => {
    const t = await read('docs/templates/timeline-templates.md');
    assert.match(t, /star/i);
    assert.match(t, /Set as the default/);
  });

  it('sending-emails and email-automation name Save changes for an edited scheduled email', async () => {
    const a = await read('docs/messages/sending-emails.mdx');
    const b = await read('docs/tasks/email-automation.mdx');
    assert.match(a, /\*\*Save changes\*\*/);
    assert.match(b, /\*\*Save changes\*\*/);
  });

  it('offices says the Logo URL field takes a link, not a file', async () => {
    const t = await read('docs/settings/offices.md');
    assert.match(t, /Logo URL[^\n]{0,200}(link|address)/i);
    assert.match(t, /not a file|no file upload|cannot upload a file|can't upload a file/i);
  });

  it('setting-up-the-portal says Everyone with a portal link is the default, other side agent included', async () => {
    const t = await read('docs/client-portal/setting-up-the-portal.mdx');
    assert.match(t, /by default/i);
    assert.match(t, /Everyone with a portal link/);
    assert.match(t, /other side's agent/i);
    const a = await read('docs/client-portal/portal-for-agents.mdx');
    assert.match(a, /setting-up-the-portal\.mdx#contact-visibility-and-private-details/);
  });

  it('email-templates explains Deactivate and Delete, who can delete, and that it cannot be undone', async () => {
    const t = await read('docs/templates/email-templates.md');
    assert.match(t, /\*\*Deactivate\*\*/);
    assert.match(t, /\*\*Delete\*\*/);
    assert.match(t, /Owner or Admin/);
    assert.match(t, /cannot be undone/i);
  });

  it('both status pages say Sofia can add a status in any chat, on a card awaiting approval', async () => {
    for (const p of [
      'docs/transactions/transaction-statuses.mdx',
      'docs/settings/transaction-configuration.md',
    ]) {
      const t = await read(p);
      assert.match(t, /ask Sofia in any chat/);
      assert.match(t, /until you approve it/);
    }
  });

  it('intake-queue says the checkbox only selects and the row opens the message', async () => {
    const t = await read('docs/operations/intake-queue.md');
    assert.match(t, /checkbox[^\n]{0,40}only selects/i);
    assert.match(t, /click (a|the) row to open/i);
  });
});
