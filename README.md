# Piyush Vedwal: portfolio

Live site: https://piyush-vedwal-portfolio.vercel.app

A single-page portfolio in plain HTML, CSS and JS (no build step), hosted on Vercel.

## LeetCode consistency, live

The consistency section reads my LeetCode profile through a small serverless function, `api/leetcode.js`.
The page refreshes it every minute, so a new solve shows up in the counter, the difficulty split and the
dot board without a redeploy.

## GitHub contributions, live

Below the LeetCode board there is a second chart for my GitHub contributions. `api/github.js` reads GitHub's public
contributions page (no token), and the page refreshes it every minute, so a new solve-commit shows up there too.

## Every solve is a GitHub commit

`.github/workflows/leetcode-sync.yml` runs every 10 minutes. `scripts/sync-leetcode.mjs` asks the API for
recent accepted problems and makes **one commit per new problem**, dated at the real solve time, so the
GitHub contribution graph follows LeetCode. Each commit adds a short note in [`leetcode/`](leetcode/)
(title, difficulty, link). Only the first accepted submission of a problem counts. It records the solve, not
the solution code.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole site |
| `api/leetcode.js` | Vercel function: LeetCode stats and recent solves |
| `api/github.js` | Vercel function: GitHub contribution calendar |
| `scripts/sync-leetcode.mjs` | Commits new solves |
| `.github/workflows/leetcode-sync.yml` | Schedule for the sync |
| `leetcode/` | One note per solved problem, plus `.synced.json` (sync state) |

## Deploy

```bash
npx vercel@latest deploy --prod
```

The earlier Streamlit version of this portfolio is still in the git history.
