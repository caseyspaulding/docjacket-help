#!/usr/bin/env node
// Fails the help build when a dollar amount appears in the billing articles or in the
// general FAQ. Prices live in one place, the plan catalog that Sofia reads with
// get_plan, and docjacket.com/pricing; a second copy in the help center drifts.
//
// Second check: no heading in the general FAQ may contain billing, pricing,
// subscription(s), credit(s) or overage(s). HelpCorpusScope cuts sections with
// such a heading for white-label tenants, and the FAQ lives outside billing/ on
// purpose, so it must never need cutting.
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';

const BILLING_DIR = 'docs/billing';
const FAQ = 'docs/getting-started/docjacket-faq.md';
const PRICE = /\$\s?\d/;
const BILLING_HEADING = /\b(billing|pricing|subscriptions?|credits?|overages?)\b/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

const files = [...(await walk(BILLING_DIR)), FAQ].sort();
const problems = [];

for (const file of files) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  let inFence = false;
  lines.forEach((line, i) => {
    if (PRICE.test(line)) {
      problems.push(`${file}:${i + 1}: dollar amount in help text: ${line.trim()}`);
    }
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (file === FAQ && !inFence && /^#{1,6}\s/.test(line) && BILLING_HEADING.test(line)) {
      problems.push(`${file}:${i + 1}: heading would be cut for white-label tenants: ${line.trim()}`);
    }
  });
}

if (problems.length > 0) {
  console.error('check-price-literals failed:\n' + problems.join('\n'));
  console.error('\nHelp text never states a price. Say "Ask Sofia what your plan costs, or see docjacket.com/pricing."');
  process.exit(1);
}
console.log(`check-price-literals: ${files.length} files, no dollar amounts, no billing-word headings in the FAQ.`);
