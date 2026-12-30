import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';

const usage = `Usage: node scripts/agent-context.mjs [options]
  --expect-root PATH  Verify the checkout against a known directory
  --refs              Show local branch and upstream names
  --subject           Show the latest commit subject
  --instructions      List repository-relative AGENTS.md paths
  --state FILE        Show marked project facts from a Markdown file
  --priorities FILE   Show marked priorities from a Markdown file
  --migrations PATH   List migration directory entries or JSON journal tags
  --help              Show this message

Content options are for local review. Use checkout-relative inputs.
Only Markdown lines beginning with "- [context] " are included.`;

function git(...args) {
  return execFileSync('git', ['--no-optional-locks', ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 32 * 1024 * 1024,
  });
}

function brief(text) {
  const clean = text.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ').trim();
  return clean.length > 160 ? clean.slice(0, 157) + '...' : clean;
}

function list(label, items) {
  const lines = [label + ' (' + items.length + ')'];
  for (const item of items.slice(0, 8)) lines.push('  - ' + brief(item));
  if (items.length > 8) lines.push('  ... ' + (items.length - 8) + ' more');
  return lines;
}

// Reject external paths and symlink components before reading any optional input.
function localPath(root, input) {
  if (!input || isAbsolute(input)) throw new Error();
  const name = relative(root, resolve(root, input));
  if (!name || isAbsolute(name) || name === '..' || name.startsWith('..' + sep)) throw new Error();
  let path = root;
  for (const part of name.split(sep)) {
    path = join(path, part);
    if (part.toLowerCase() === '.git' || lstatSync(path).isSymbolicLink()) throw new Error();
  }
  return path;
}

function isLocalFile(root, file) {
  try { return lstatSync(localPath(root, file)).isFile(); }
  catch { return false; }
}

function readText(path) {
  const stat = lstatSync(path);
  if (!stat.isFile() || stat.size > 1024 * 1024) throw new Error();
  return readFileSync(path, 'utf8');
}

function summaries(path) {
  if (!/\.md$/i.test(path)) throw new Error();
  return readText(path).split(/\r?\n/)
    .filter(line => line.startsWith('- [context] '))
    .map(line => line.slice('- [context] '.length).trim()).filter(Boolean);
}

function migrations(path) {
  if (lstatSync(path).isDirectory()) {
    return readdirSync(path, { withFileTypes: true })
      .filter(entry => !entry.name.startsWith('.') && (entry.isFile() || entry.isDirectory()))
      .map(entry => entry.name).sort();
  }
  if (!/\.json$/i.test(path)) throw new Error();
  const journal = JSON.parse(readText(path));
  if (!Array.isArray(journal?.entries)) throw new Error();
  return journal.entries.map(entry => {
    if (typeof entry?.tag !== 'string' || !entry.tag.trim()) throw new Error();
    return entry.tag;
  });
}

function checkout(options) {
  const root = git('rev-parse', '--show-toplevel').replace(/\r?\n$/, '');
  if (options['expect-root'] !== undefined && (!options['expect-root'] ||
      realpathSync(options['expect-root']) !== realpathSync(root))) {
    throw new Error();
  }

  // NUL delimiters keep even paths with newlines in a single record.
  const status = git('status', '--porcelain=v2', '--branch', '--no-renames',
    '--untracked-files=all', '-z').split('\0').filter(Boolean);
  const headers = new Map();
  let staged = 0, unstaged = 0, untracked = 0, conflicts = 0;
  for (const record of status) {
    if (record.startsWith('# ')) {
      const end = record.indexOf(' ', 2);
      headers.set(record.slice(2, end), record.slice(end + 1));
    } else if (record.startsWith('? ')) untracked++;
    else if (record.startsWith('u ')) conflicts++;
    else if (record.startsWith('1 ')) {
      if (record[2] !== '.') staged++;
      if (record[3] !== '.') unstaged++;
    } else throw new Error();
  }
  const head = headers.get('branch.head');
  const oid = headers.get('branch.oid');
  const upstream = headers.get('branch.upstream');
  if (!head || !oid) throw new Error();
  const initial = oid === '(initial)';
  const detached = head === '(detached)';
  const lines = [
    'Before We Ship | Local project context',
    'Checkout: ' + (detached ? 'detached HEAD' : 'branch'),
    'Revision: ' + (initial ? 'no commits yet' : oid),
    'Upstream: ' + (detached ? 'not applicable' : upstream ? 'configured' : 'none'),
  ];
  if (options.refs && !detached) {
    lines.push('Branch name: ' + brief(head));
    if (upstream) lines.push('Upstream name: ' + brief(upstream));
  }
  if (!initial) {
    const format = options.subject ? '%cI%x00%s' : '%cI';
    const [date, subject] = git('log', '-1', '--no-show-signature', '--no-notes', '--format=' + format, oid).split('\0');
    lines.push('Committed: ' + brief(date));
    if (options.subject) lines.push('Subject: ' + brief(subject));
  }
  lines.push('Working tree: ' + (staged + unstaged + untracked + conflicts ? 'local changes present' : 'clean'));
  lines.push('Staged: ' + staged + ' | Unstaged: ' + unstaged + ' | Untracked: ' + untracked + ' | Conflicts: ' + conflicts);
  const docs = ['AGENTS.md', 'COORDINATION.md', 'README.md', 'docs/PROJECT_STATE.md', 'docs/TODO.md', 'docs/ENVIRONMENTS.md'];
  const present = docs.filter(file => isLocalFile(root, file));
  lines.push('Context files present: ' + (present.join(', ') || 'none of the suggested files'));
  return { root, lines };
}

function context(options) {
  const { root, lines } = checkout(options);
  const inputs = {
    instructions: ['Instruction files', () => {
      const paths = git('-C', root, 'ls-files', '-z', '--cached', '--others', '--exclude-standard',
        '--', 'AGENTS.md', ':(glob)**/AGENTS.md').split('\0').filter(Boolean);
      return [...new Set(paths)].filter(file => isLocalFile(root, file)).sort();
    }],
    state: ['Project state', () => summaries(localPath(root, options.state))],
    priorities: ['Current priorities', () => summaries(localPath(root, options.priorities))],
    migrations: ['Migration entries on disk', () => migrations(localPath(root, options.migrations))],
  };
  for (const [key, [label, read]] of Object.entries(inputs)) {
    if (options[key] === undefined) continue;
    try { lines.push(...list(label, read())); }
    catch {
      lines.push(label + ': unavailable. Check the requested source and format.');
      process.exitCode = 1;
    }
  }
  console.log(lines.join('\n'));
}

const flag = { type: 'boolean' };
const path = { type: 'string' };
try {
  const { values } = parseArgs({ options: {
    help: flag, refs: flag, subject: flag, instructions: flag,
    'expect-root': path, state: path, priorities: path, migrations: path,
  } });
  if (values.help) console.log(usage);
  else context(values);
} catch {
  console.error('Context unavailable. Check Git, the expected checkout and options. Use --help for usage.');
  process.exitCode = 1;
}
