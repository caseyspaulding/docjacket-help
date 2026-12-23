import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read = (p) => readFile(p, 'utf8');
const INDEX = 'docs/what-sofia-can-do/index.mdx';
const PROMPTS = 'docs/what-sofia-can-do/prompts-that-work.mdx';

describe('WhatSofiaCanDoCopyTests', () => {
  it('lists the jobs in one group per kind of work', async () => {
    const t = await read(INDEX);
    for (const id of ['getting-set-up', 'running-deals', 'email-and-texts', 'documents', 'filing', 'what-she-knows', 'what-she-cant-do']) {
      assert.ok(t.includes(`{#${id}}`), `has the ${id} group`);
    }
  });

  it('says who approves, and that a sent email has no Undo', async () => {
    const t = await read(INDEX);
    assert.match(t, /Sofia prepares, you approve/);
    assert.match(t, /never takes back an email/);
  });

  it('presents website filing as a pilot, not as something everyone has', async () => {
    const t = await read(INDEX);
    assert.match(t, /is a pilot\. It is on only for some organizations/);
  });

  it('introduces the prompts without a guarantee or a pass rate', async () => {
    const t = await read(PROMPTS);
    assert.match(t, /We've tried these with Sofia\. Her wording may differ, and you approve changes before they happen\./);
    assert.match(t, /not with Claude, ChatGPT or another assistant/);
    assert.doesNotMatch(t, /\d+\s*%|guarantee|\d+ of \d+/i);
  });

  it('gives every prompt its own copy block and says what comes back or what is approved', async () => {
    const t = await read(PROMPTS);
    const blocks = [...t.matchAll(/```text\n([^\n]+)\n```\n\n([^\n]+)/g)];
    assert.ok(blocks.length > 0);
    assert.equal(blocks.length, t.split('```text').length - 1);
    for (const [, prompt, line] of blocks) {
      assert.match(line, /\*\*You (get|approve)\*\*/, prompt);
    }
  });

  it('links the new pages from Meet Sofia, AI features, Getting started and AI Access', async () => {
    for (const p of ['docs/ai-features/ask-ai-assistant.mdx', 'docs/ai-features/index.mdx', 'docs/getting-started/index.mdx', 'docs/ai-access/index.mdx']) {
      assert.match(await read(p), /what-sofia-can-do/, p);
    }
  });

  it('documents Merge into one PDF instead of saying DocJacket cannot merge', async () => {
    const t = await read('docs/documents/index.mdx');
    assert.match(t, /\*\*Merge into one PDF\*\*/);
    assert.doesNotMatch(t, /can't merge/);
  });
});
