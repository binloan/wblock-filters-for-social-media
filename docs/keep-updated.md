# Keep rules current

Upstream changes often (platforms rename CSS classes). Three ways to follow it; all run the same scripts.

## A. GitHub Action (recommended, hands-off)

[`.github/workflows/sync.yml`](../.github/workflows/sync.yml) runs daily:

1. downloads upstream `filterlist.txt`
2. converts it to AdGuard syntax
3. validates every rule
4. commits `dist/` if anything changed

wBlock then picks up the new file on its next scheduled update.

Setup:

1. Push this repo to GitHub.
2. Settings → Actions → General → Workflow permissions → **Read and write**.
3. Actions tab → *sync-filters* → **Run workflow** once to test.

If upstream adds a rule the converter cannot handle, the run **fails** and GitHub e-mails you. `dist/` keeps the last good version. Fix it with option C.

GitHub pauses scheduled workflows after 60 days without repo activity; the workflow adds a keepalive commit before that happens.

## B. Manual / local

```sh
cd scripts
npm ci
npm run sync    # fetch + convert
npm run check   # validate
git add -A && git commit -m "chore(sync): update lists from upstream" && git push
```

## C. Agent command

In Claude Code, inside this repo: `/sync-filters`. It runs the sync and, when a new upstream rule fails to convert, adds an override in `scripts/overrides.json` and re-validates.

## When a rule fails

The error names the upstream line. Typical fixes:

- `$path` regex with lookahead (`(?!`): Safari cannot do it. Drop the path restriction or list the paths.
- New uBO-only operator: add a replacement (or `[]` to drop it) in `scripts/overrides.json`.
