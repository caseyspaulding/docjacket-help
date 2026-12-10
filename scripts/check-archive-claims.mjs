#!/usr/bin/env node
// Fails when a help page makes an archive claim DocJacket does not back (docjacket-v3#10674):
// archives are a hash-verified copy kept for the organization's period (3 years by default),
// not WORM or immutable storage, and not kept for 7 years.
//   - `WORM`, `2729` or `non-erasable`, anywhere in docs/
//   - `immutable` within 80 characters of `archiv`
//   - `7 years` within 80 characters of `retain` or `kept`
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';

const DOCS = 'docs';
const NEAR = 80;

const ALWAYS = [
  {name: 'WORM', re: /\bWORM\b/g},
  {name: '2729', re: /\b2729\b/g},
  {name: 'non-erasable', re: /non-erasable/gi},
];
const NEAR_RULES = [
  {name: 'immutable near archiv', re: /immutable/gi, near: /archiv/i},
  {name: '7 years near retain/kept', re: /\b7 years\b/gi, near: /retain|kept/i},
];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

const hits = [];
for (const file of (await walk(DOCS)).sort()) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  lines.forEach((line, i) => {
    for (const r of ALWAYS) {
      if (r.re.test(line)) hits.push({file, line: i + 1, rule: r.name, text: line});
      r.re.lastIndex = 0;
    }
    for (const r of NEAR_RULES) {
      for (const m of line.matchAll(r.re)) {
        const window = line.slice(Math.max(0, m.index - NEAR), m.index + m[0].length + NEAR);
        if (r.near.test(window)) hits.push({file, line: i + 1, rule: r.name, text: line});
      }
    }
  });
}

if (hits.length === 0) {
  console.log('archive-claims check: no banned archive claims found.');
  process.exit(0);
}
for (const h of hits) {
  console.error(`${h.file}:${h.line}: [${h.rule}] ${h.text.trim().slice(0, 140)}`);
}
console.error(`archive-claims check: ${hits.length} banned archive claim(s). Say what DocJacket does: a hash-verified copy kept for the organization's period (3 years by default), never deleted automatically.`);
process.exit(1);
