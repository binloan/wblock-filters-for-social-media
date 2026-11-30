---
description: Pull the upstream uBO social-media list, rebuild the wBlock lists, fix conversion failures
---

Sync the wBlock lists with upstream.

1. Read `docs/agent/rules.md` and `docs/agent/conversion.md`.
2. In `scripts/`, run `npm ci` if `node_modules` is missing.
3. Run `node scripts/build.mjs --fetch`, then `node scripts/check.mjs`.
4. If both pass: show `git diff --stat upstream dist` and a short summary of which platforms changed. Commit with a Conventional Commit message (`chore(sync): update lists from upstream`) only if the user asked for a commit.
5. If conversion or validation fails: identify the offending upstream line, add an entry to `scripts/overrides.json` (exact upstream line -> AdGuard-syntax replacement, or `[]` to drop), or extend `fixScriptlet` in `scripts/build.mjs` if the pattern is general. Re-run steps 3 until clean. Record non-obvious decisions in `docs/agent/conversion.md`.
6. Report what changed and any rule that was dropped or weakened.
