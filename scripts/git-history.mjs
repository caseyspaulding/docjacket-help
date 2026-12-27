// "Last updated" dates come from git history. The production and CI builds start from a
// one-commit clone, where every file looks as if it changed in the latest commit, so every
// page would claim today's date. Fetch the rest of the history first.
import {execFileSync} from 'node:child_process';

const git = (cwd, ...args) =>
  execFileSync('git', args, {cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000}).trim();

/** True when full history is available. False means dates can't be trusted and must be left out. */
export function ensureFullGitHistory(cwd = process.cwd()) {
  try {
    if (git(cwd, 'rev-parse', '--is-shallow-repository') === 'false') return true;
    git(cwd, 'fetch', '--quiet', '--unshallow', 'origin');
    return git(cwd, 'rev-parse', '--is-shallow-repository') === 'false';
  } catch (error) {
    console.warn(`[git-history] Full history unavailable; leaving out "last updated" dates. ${error.message}`);
    return false;
  }
}
