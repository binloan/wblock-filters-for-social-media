# Plan: wBlock filter list from uBlock social-media list

Status: active (waiting on GitHub hosting)

## Goal
Convert `BevizLaszlo/UBlock-Filters-for-Social-Media` (uBO syntax) into an AdGuard-syntax list that wBlock 3.2.3 (SafariConverterLib + AdGuard scriptlets) compiles. Host it as a URL for wBlock "custom list" and keep it in sync automatically.

## Findings
- wBlock 3.2.3 = AdGuard syntax. wBlock `main` (Nov 2026) is moving to a uBO-semantics engine (`wblock-engine`) that still normalizes AdGuard syntax → an AdGuard-syntax list works on both.
- uBO-only constructs in upstream: `:has-text()`, `:matches-path()`, `##+js(...)`.
- `$path` regex in SafariConverterLib must be Safari-compatible (no lookahead).
- AdGuard `json-prune` supports `[-]`; `json-prune-xhr-response` takes positional `(props, required, propsToMatch, stack)`.

## Steps
- [x] Read both repos, verify wBlock syntax support
- [x] Probe `@adguard/agtree` conversion (mechanical part OK; xhr scriptlet + `$path` need overrides)
- [x] `scripts/build.mjs`: fetch upstream, convert (agtree + `scripts/overrides.json`), split per platform, write `dist/`
- [x] `scripts/check.mjs`: validate output (parse, scriptlet names, Safari-safe regex, no uBO leftovers)
- [x] `.github/workflows/sync.yml`: scheduled sync, commit when changed, fail loudly on unconvertible rules
- [x] `.claude/commands/sync-filters.md`: agent command for manual sync + fixing failures
- [x] Docs: `docs/install-on-iphone.md`, `docs/keep-updated.md`, agent docs, README
- [x] Git init + commit
- [x] Public-ready: README, LICENSE, THIRD_PARTY_NOTICES, .gitattributes
- [ ] Hosting: user pushes to GitHub, enables Actions write permission, adds URL in wBlock

## Decisions
- Drop upstream's "except `/feed/history`" lookahead on YouTube Shorts shelf rules (not expressible in Safari regex). Side effect: Shorts shelf also hidden on history page.
- Output: one combined list + one list per platform.
