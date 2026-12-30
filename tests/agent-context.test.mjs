import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const reporter = fileURLToPath(new URL('../scripts/agent-context.mjs', import.meta.url));

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'context-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const repo = join(base, 'checkout');
  mkdirSync(repo);
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith('GIT_')) delete env[key];
  }
  env.GIT_CONFIG_NOSYSTEM = '1';
  env.GIT_CONFIG_GLOBAL = join(base, 'empty');
  env.GIT_CEILING_DIRECTORIES = base;
  const git = (...args) => execFileSync('git', ['-c', 'user.name=Example', '-c',
    'user.email=test@example.invalid', ...args], { cwd: repo, env, encoding: 'utf8' }).trim();
  function report(args = [], code = 0, cwd = repo) {
    const r = spawnSync(process.execPath, [reporter, ...args], { cwd, env, encoding: 'utf8' });
    assert.equal(r.status, code, r.stdout + r.stderr);
    return r.stdout + r.stderr;
  }
  git('init', '-q', '-b', 'private-branch');
  return { base, repo, git, report };
}

test('default output counts edits without exposing local content or changing the index', t => {
  const { repo, git, report } = fixture(t);
  assert.match(report(), /no commits yet/);
  const file = join(repo, 'private-file');
  writeFileSync(file, 'private text');
  git('add', '.');
  git('commit', '-qm', 'private subject');
  assert.match(report(), /Working tree: clean/);
  git('branch', 'upstream-example');
  git('branch', '--set-upstream-to=upstream-example');
  writeFileSync(file, 'staged');
  git('add', '.');
  writeFileSync(file, 'unstaged');
  writeFileSync(join(repo, 'private-other'), 'other');
  const index = join(repo, '.git', 'index');
  const before = readFileSync(index);
  const output = report();
  assert.deepEqual(readFileSync(index), before);
  assert.match(output, /Staged: 1 .*Unstaged: 1 .*Untracked: 1 .*Conflicts: 0/);
  assert.match(output, /Upstream: configured/);
  assert.ok(output.includes(git('rev-parse', 'HEAD')));
  assert.ok(!output.includes(repo));
  assert.doesNotMatch(output, /private|upstream-example/);
  const details = report(['--refs', '--subject']);
  assert.match(details, /private-branch/);
  assert.match(details, /upstream-example/);
  assert.match(details, /private subject/);
  git('switch', '-q', '--detach');
  assert.match(report(), /detached HEAD/);
});

test('only requested summaries and non-ignored instruction files appear from a subdirectory', t => {
  const { repo, report } = fixture(t);
  const docs = join(repo, 'docs');
  mkdirSync(docs);
  writeFileSync(join(repo, '.gitignore'), 'ignored/\n');
  mkdirSync(join(repo, 'ignored'));
  for (const dir of [repo, docs, join(repo, 'ignored')]) writeFileSync(join(dir, 'AGENTS.md'), 'private rules');
  writeFileSync(join(docs, 'PROJECT_STATE.md'), '# Private\n- [context] Uses synthetic records\r\n- hidden\n');
  writeFileSync(join(docs, 'TODO.md'), '- [context] Verify retries\n- hidden');
  const args = ['--state', 'docs/PROJECT_STATE.md', '--priorities', 'docs/TODO.md', '--instructions'];
  assert.doesNotMatch(report([], 0, docs), /synthetic|retries|private|hidden/i);
  const output = report(args, 0, docs);
  assert.match(output, /Uses synthetic records/);
  assert.match(output, /Verify retries/);
  assert.match(output, /Instruction files \(2\)/);
  assert.match(output, /docs\/AGENTS.md/);
  assert.doesNotMatch(output, /ignored|hidden|private rules/i);
});

test('journal and directory inventories are bounded and malformed input stays unknown', t => {
  const { repo, report } = fixture(t);
  const journal = join(repo, 'history.json');
  const entries = Array.from({ length: 10 }, (_, i) => ({ tag: 'step-' + i }));
  writeFileSync(journal, JSON.stringify({ entries }));
  const output = report(['--migrations', 'history.json']);
  assert.match(output, /Migration entries on disk \(10\)/);
  assert.match(output, /step-0/);
  assert.match(output, /2 more/);
  assert.doesNotMatch(output, /step-9/);
  mkdirSync(join(repo, 'changes'));
  writeFileSync(join(repo, 'changes', 'first.sql'), 'private SQL');
  const files = report(['--migrations', 'changes']);
  assert.match(files, /first.sql/);
  assert.doesNotMatch(files, /private SQL/);
  writeFileSync(journal, '{"entries":[{"unexpected":"private error"}]}');
  const failed = report(['--migrations', 'history.json'], 1);
  assert.match(failed, /unavailable/);
  assert.doesNotMatch(failed, /private error|on disk \(0\)/);
});

test('invalid checkout and optional inputs fail without leaking raw errors', t => {
  const { base, repo, report } = fixture(t);
  writeFileSync(join(base, 'outside.md'), '- [context] hidden');
  assert.match(report(['--expect-root', repo]), /Checkout: branch/);
  for (const args of [['--expect-root', base], ['--state', '../outside.md'], ['--state', 'missing.md'],
    ['--state', join(base, 'outside.md')], ['--unknown']]) {
    const output = report(args, 1);
    assert.doesNotMatch(output, /hidden|outside.md|missing.md/);
    assert.ok(!output.includes(base));
  }
  const outside = join(base, 'outside');
  mkdirSync(outside);
  assert.match(report([], 1, outside), /Context unavailable/);
  if (process.platform !== 'win32') {
    symlinkSync(base, join(repo, 'linked'));
    assert.doesNotMatch(report(['--state', 'linked/outside.md'], 1), /hidden/);
  }
});

test('a merge conflict stays distinct from ordinary staged and unstaged work', t => {
  const { repo, git, report } = fixture(t);
  const file = join(repo, 'conflicting.txt');
  function commit(text) {
    writeFileSync(file, text);
    git('add', 'conflicting.txt');
    git('commit', '-qm', text);
  }
  commit('base');
  git('switch', '-q', '-c', 'alternative');
  commit('alternative change');
  git('switch', '-q', 'private-branch');
  commit('current change');
  assert.throws(() => git('merge', '--no-edit', 'alternative'), error => error.status === 1);
  assert.match(report(), /Staged: 0 .*Unstaged: 0 .*Untracked: 0 .*Conflicts: 1/);
  assert.equal(git('status', '--porcelain'), 'UU conflicting.txt');
});
