# Plan: wBlock filter list from uBlock social-media list

Status: active (waiting on GitHub hosting)

## Goal
Convert `BevizLaszlo/UBlock-Filters-for-Social-Media` (uBO syntax) into an AdGuard-syntax list that wBlock 3.2.3 (SafariConverterLib + AdGuard scriptlets) compiles. Host it as a URL for wBlock "custom list" and update it manually.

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
- [x] ~~GitHub Action sync~~ removed: updates are manual only (decision by user)
- [x] `.claude/commands/sync-filters.md`: agent command for manual sync + fixing failures
- [x] Docs: `docs/install-on-iphone.md`, `docs/update-manually.md`, agent docs, README
- [x] Git init + commit
- [x] Public-ready: README, LICENSE, THIRD_PARTY_NOTICES, .gitattributes
- [ ] Hosting: user pushes to GitHub, adds URL in wBlock

## Follow-up: nothing hides (reported by user)
- User tested Instagram + YouTube on iPhone: list enabled with rule count > 0, Scripts extension allowed, still nothing hidden.
- Added `custom/instagram.txt`, `custom/youtube.txt`: Reels/Shorts buttons + feed items, link-based selectors.
- [ ] Root cause unknown. Wanted to run SafariConverterLib 4.3.0 (wBlock 3.2.3's pinned converter) in a Swift Linux container to inspect its compiled output; sandbox denied it. Needs user decision.

## Follow-up: Home Screen web apps (PWA)
- Works in Safari now (user confirmed). In iOS PWAs only native rules apply (no Safari extensions).
- Custom rules switched to plain `##` + `:has()` (native). `check.mjs` prints native/extension split.
- Workaround for full coverage: add to Home Screen with "Open as Web App" off (maintainer advice, unverified).

## Decisions
- Drop upstream's "except `/feed/history`" lookahead on YouTube Shorts shelf rules (not expressible in Safari regex). Side effect: Shorts shelf also hidden on history page.
- Output: one combined list + one list per platform.
