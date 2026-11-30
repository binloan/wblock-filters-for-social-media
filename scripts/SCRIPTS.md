# Scripts

Run from `scripts/` after `npm ci`.

| Script | Purpose | Run |
|---|---|---|
| `build.mjs` | Convert `upstream/filterlist.txt` to AdGuard syntax into `dist/`. `--fetch` downloads upstream first. | `npm run sync` (`npm run build` skips the fetch) |
| `check.mjs` | Validate `dist/*.txt`: parse, scriptlet names, no uBO leftovers, Safari-safe `$path`. | `npm run check` |
| `../custom/*.txt` | Data, not scripts: hand-written rules appended per platform by `build.mjs`. | edit by hand, then `npm run build` |
| `overrides.json` | Data, not a script: exact upstream line → replacement lines. | edit by hand |
