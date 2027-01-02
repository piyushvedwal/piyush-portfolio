// Vercel serverless function: GitHub contribution calendar for the portfolio.
// Reads GitHub's public contributions page, so it needs no token.
const USER = 'piyushvedwal';

module.exports = async (req, res) => {
  try {
    // ?year=2026 -> only that calendar year
    const q = +new URL(req.url, 'http://x').searchParams.get('year');
    const year = Number.isInteger(q) && q >= 2015 && q <= new Date().getUTCFullYear() ? q : null;
    const range = year ? `?from=${year}-01-01&to=${year}-12-31` : '';
    const r = await fetch('https://github.com/users/' + USER + '/contributions' + range, {
      headers: { 'user-agent': 'Mozilla/5.0 (portfolio-sync)', accept: 'text/html' }
    });
    if (!r.ok) throw new Error('github http ' + r.status);
    const html = await r.text();

    // tooltip text per cell: "3 contributions on May 4th." / "No contributions on ..."
    const counts = {};
    for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      const n = m[2].match(/^(\d[\d,]*) contribution/);
      counts[m[1]] = n ? +n[1].replace(/,/g, '') : 0;
    }
    const days = [];
    for (const m of html.matchAll(/<td\b[^>]*>/g)) {
      const t = m[0];
      const date = (t.match(/data-date="([^"]+)"/) || [])[1];
      if (!date) continue;
      const id = (t.match(/\bid="([^"]+)"/) || [])[1];
      const level = +((t.match(/data-level="(\d)"/) || [])[1] || 0);
      days.push({ date, count: counts[id] || 0, level });
    }
    if (!days.length) throw new Error('no calendar found');
    days.sort((a, b) => (a.date < b.date ? -1 : 1));

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(JSON.stringify({
      username: USER,
      year,
      total: days.reduce((s, d) => s + d.count, 0),
      days,
      fetchedAt: Date.now()
    }));
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: String(e.message || e) });
  }
};
