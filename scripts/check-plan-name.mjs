#!/usr/bin/env node
// Fails the help build when a page names the paid plan "Professional". The paid plan is
// called Pro everywhere (docjacket-v3 DECISIONS 2026-11-15). The plan_key "professional"
// (lowercase), the contact role category "Professional (Agents)" and the email signature
// layout "Professional" are different things and are allowed outside docs/billing/.
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const DOCS_DIR = 'docs';
const BILLING_PREFIX = 'docs/billing/';
const PLAN_WORD = /\bProfessional\s+(plan|tier|subscription)s?\b/i;
const PLAN_VERB = /\b(upgrad(?:e|es|ed|ing)|subscrib(?:e|es|ing))\s+to\s+(?:the\s+)?Professional\b/i;
const CAPITAL = /\bProfessional\b/;

export function findPlanNameProblems(markdown, file) {
  const inBilling = file.split(path.sep).join('/').startsWith(BILLING_PREFIX);
  const problems = [];
  markdown.split('\n').forEach((line, i) => {
    const hit = inBilling
      ? CAPITAL.test(line)
      : PLAN_WORD.test(line) || PLAN_VERB.test(line);
    if (hit) problems.push(`${file}:${i + 1}: paid plan is called Pro, not Professional: ${line.trim()}`);
  });
  return problems;
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = (await walk(DOCS_DIR)).sort();
  const problems = [];
  for (const file of files) {
    problems.push(...findPlanNameProblems(await readFile(file, 'utf8'), file));
  }
  if (problems.length > 0) {
    console.error('check-plan-name failed:\n' + problems.join('\n'));
    console.error('\nThe paid plan is called Pro. The button reads "Upgrade to Pro".');
    process.exit(1);
  }
  console.log(`check-plan-name: ${files.length} files, no page calls the paid plan Professional.`);
}
