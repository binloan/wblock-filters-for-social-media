# Update manually

The list only changes when you rebuild and push it. Run this when a platform changes its layout and a rule stops working.

## Script

```sh
cd scripts
npm ci          # first time only
npm run sync    # fetch upstream + convert into dist/
npm run check   # validate
git add -A && git commit -m "chore(sync): update lists from upstream" && git push
```

`npm run sync` reports how many files in `dist/` changed. If it says 0, upstream has nothing new.

wBlock then loads the new file on its own update schedule, or when you refresh the list.

## Agent command

In Claude Code, inside this repo: `/sync-filters`. It runs the sync and, when a new upstream rule fails to convert, adds an override in `scripts/overrides.json` and re-validates.

## When a rule fails

The error names the upstream line. Typical fixes:

- `$path` regex with lookahead (`(?!`): Safari cannot do it. Drop the path restriction or list the paths.
- New uBO-only operator: add a replacement (or `[]` to drop it) in `scripts/overrides.json`.
