// Turns every NEW accepted LeetCode problem into one git commit, dated at the real solve time,
// so the GitHub contribution graph matches LeetCode. Runs from GitHub Actions (see
// .github/workflows/leetcode-sync.yml). No dependencies; needs Node 18+ and git.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const API = process.env.LEETCODE_API || 'https://piyush-vedwal-portfolio.vercel.app/api/leetcode';
const AUTHOR_NAME = process.env.GIT_AUTHOR_NAME || 'Piyush Vedwal';
const AUTHOR_EMAIL = process.env.GIT_AUTHOR_EMAIL; // must be an email linked to the GitHub account
const STATE = 'leetcode/.synced.json';
const MAX_PER_RUN = 25;

if (!AUTHOR_EMAIL) throw new Error('GIT_AUTHOR_EMAIL is not set');

const res = await fetch(API, { headers: { 'cache-control': 'no-cache' } });
if (!res.ok) throw new Error(`API ${res.status}`);
const data = await res.json();
const recent = (data.recent || []).slice().sort((a, b) => a.ts - b.ts); // oldest first

mkdirSync('leetcode', { recursive: true });
let state;
if (existsSync(STATE)) state = JSON.parse(readFileSync(STATE, 'utf8'));
else {
  // First ever run: treat everything visible right now as already synced, commit only what comes next.
  const since = Math.floor(Date.now() / 1000);
  state = { since, slugs: [...new Set(recent.map(r => r.slug))] };
  writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
  console.log('Initialised state, nothing committed.');
  process.exit(0);
}

const known = new Set(state.slugs);
const todo = [];
for (const r of recent) {
  if (r.ts <= state.since || known.has(r.slug)) continue;
  known.add(r.slug);            // first accepted submission of a problem only
  todo.push(r);
}
if (!todo.length) { console.log('No new problems.'); process.exit(0); }

const git = (args, env = {}) => execFileSync('git', args, { stdio: 'inherit', env: { ...process.env, ...env } });
const pad = n => String(n || '').padStart(4, '0');

let done = 0;
for (const r of todo.slice(0, MAX_PER_RUN)) {
  const when = new Date(r.ts * 1000);
  const file = `leetcode/${r.number ? pad(r.number) + '-' : ''}${r.slug}.md`;
  const body = [
    `# ${r.number ? r.number + '. ' : ''}${r.title}`,
    '',
    `- Difficulty: ${r.difficulty || 'n/a'}`,
    `- Problem: https://leetcode.com/problems/${r.slug}/`,
    `- Solved: ${when.toISOString().replace('T', ' ').slice(0, 16)} UTC`,
    ''
  ].join('\n');
  writeFileSync(file, body);
  state.slugs = [...new Set([...state.slugs, r.slug])];
  writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
  const iso = when.toISOString();
  git(['add', file, STATE]);
  git(['commit', '-m', `Solve ${r.number ? r.number + '. ' : ''}${r.title}${r.difficulty ? ' (' + r.difficulty + ')' : ''}`], {
    GIT_AUTHOR_NAME: AUTHOR_NAME, GIT_AUTHOR_EMAIL: AUTHOR_EMAIL, GIT_AUTHOR_DATE: iso,
    GIT_COMMITTER_NAME: AUTHOR_NAME, GIT_COMMITTER_EMAIL: AUTHOR_EMAIL, GIT_COMMITTER_DATE: iso
  });
  done++;
}
console.log(`Committed ${done} problem(s).`);
