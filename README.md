# Piyush Vedwal: portfolio

Live site: https://piyush-vedwal-portfolio.vercel.app

A single-page portfolio in plain HTML, CSS and JS (no build step), hosted on Vercel.

## Live consistency charts

The consistency section has two charts that refresh every minute without a redeploy:

- **LeetCode:** `api/leetcode.js` reads my public LeetCode profile (solved count, difficulty split, submission calendar).
- **GitHub:** `api/github.js` reads GitHub's public contributions page (no token needed).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole site |
| `api/leetcode.js` | Vercel function: LeetCode stats |
| `api/github.js` | Vercel function: GitHub contribution calendar |
| `scripts/sync-leetcode.mjs` | Background sync job |
| `.github/workflows/leetcode-sync.yml` | Schedule for the sync job |
| `leetcode/` | Activity notes and sync state |

## Deploy

```bash
npx vercel@latest deploy --prod
```

The earlier Streamlit version of this portfolio is still in the git history.
