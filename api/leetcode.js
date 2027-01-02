// Vercel serverless function: live LeetCode stats for the portfolio.
// The browser (and GitHub Actions) call this instead of LeetCode directly, because
// LeetCode blocks cross-origin browser calls and often blocks CI runners.
const USER = 'piyushvedwal';

const MAIN = `query p($u:String!){
  matchedUser(username:$u){
    submissionCalendar
    submitStatsGlobal{acSubmissionNum{difficulty count}}
  }
  recentAcSubmissionList(username:$u, limit:20){id title titleSlug timestamp}
}`;

const YEAR = `query y($u:String!,$y:Int!){matchedUser(username:$u){userCalendar(year:$y){submissionCalendar}}}`;

// ?year=2026 -> only that calendar year's submissions
async function yearCalendar(year, res) {
  const j = await gql(YEAR, { u: USER, y: year });
  const c = j && j.data && j.data.matchedUser && j.data.matchedUser.userCalendar;
  if (!c) throw new Error('no calendar in response');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  res.status(200).json({ username: USER, year, calendar: JSON.parse(c.submissionCalendar || '{}') });
}

async function gql(query, variables) {
  const r = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      referer: 'https://leetcode.com/u/' + USER + '/',
      'user-agent': 'Mozilla/5.0 (portfolio-sync)'
    },
    body: JSON.stringify({ query, variables })
  });
  if (!r.ok) throw new Error('leetcode http ' + r.status);
  return r.json();
}

// Best effort: difficulty and problem number for the recent slugs, in one request.
async function details(slugs) {
  const out = {};
  if (!slugs.length) return out;
  try {
    const q = 'query{' + slugs.map((s, i) => `q${i}:question(titleSlug:${JSON.stringify(s)}){difficulty questionFrontendId}`).join(' ') + '}';
    const j = await gql(q, {});
    slugs.forEach((s, i) => { const d = j.data && j.data['q' + i]; if (d) out[s] = d; });
  } catch (e) { /* details are optional */ }
  return out;
}

module.exports = async (req, res) => {
  try {
    const year = +new URL(req.url, 'http://x').searchParams.get('year');
    if (year >= 2015 && year <= new Date().getUTCFullYear() && Number.isInteger(year)) return await yearCalendar(year, res);
    const j = await gql(MAIN, { u: USER });
    const u = j && j.data && j.data.matchedUser;
    if (!u) throw new Error('no user in response');
    const by = {};
    u.submitStatsGlobal.acSubmissionNum.forEach(x => (by[x.difficulty] = x.count));
    const recentRaw = (j.data.recentAcSubmissionList || []);
    const det = await details([...new Set(recentRaw.map(x => x.titleSlug))]);
    const recent = recentRaw.map(x => ({
      id: x.id, title: x.title, slug: x.titleSlug, ts: +x.timestamp,
      difficulty: (det[x.titleSlug] || {}).difficulty || null,
      number: (det[x.titleSlug] || {}).questionFrontendId || null
    }));
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(JSON.stringify({
      username: USER,
      solved: by.All || 0, easy: by.Easy || 0, medium: by.Medium || 0, hard: by.Hard || 0,
      calendar: JSON.parse(u.submissionCalendar || '{}'),
      recent,
      fetchedAt: Date.now()
    }));
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: String(e.message || e) });
  }
};
