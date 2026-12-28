import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {after, test} from 'node:test';
import {pathToFileURL} from 'node:url';
import {ensureFullGitHistory} from './git-history.mjs';

const root = mkdtempSync(join(tmpdir(), 'git-history-'));
after(() => rmSync(root, {recursive: true, force: true}));

const git = (cwd, args, date) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: date ? {...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date} : process.env,
  }).trim();

const source = join(root, 'source');
git(root, ['init', '-q', source]);
for (const [file, date] of [['old.md', '2026-01-02T00:00:00Z'], ['new.md', '2026-06-07T00:00:00Z']]) {
  writeFileSync(join(source, file), file);
  git(source, ['add', file]);
  git(source, ['commit', '-qm', file], date);
}
const shallowClone = (name) => {
  git(root, ['clone', '-q', '--depth', '1', pathToFileURL(source).href, name]);
  return join(root, name);
};
const dateOf = (cwd, file) => git(cwd, ['log', '-1', '--format=%aI', '--', file]).slice(0, 10);

test('a one-commit clone gets its history back, so an old page keeps its old date', () => {
  const clone = shallowClone('ok');
  assert.equal(dateOf(clone, 'old.md'), '2026-06-07');
  assert.equal(ensureFullGitHistory(clone), true);
  assert.equal(dateOf(clone, 'old.md'), '2026-01-02');
});

test('reports false when the history cannot be fetched', () => {
  const clone = shallowClone('offline');
  git(clone, ['remote', 'set-url', 'origin', join(root, 'missing')]);
  assert.equal(ensureFullGitHistory(clone), false);
});

test('reports false outside a git repository', () => {
  assert.equal(ensureFullGitHistory(root), false);
});
