# Conversion details

Pipeline in `scripts/build.mjs`:

1. Split upstream `filterlist.txt` by `! ----- NAME FILTERS -----` markers (same markers upstream's `split_list.py` uses).
2. Per line: an exact match in `scripts/overrides.json` wins; otherwise `@adguard/agtree` `RawRuleConverter.convertToAdg`.
3. `fixScriptlet` post-processes the json-prune scriptlets.
4. Append `custom/<platform>.txt` (hand-written, no conversion) to the platform's rules.
5. Write `dist/<platform>.txt` and `dist/social-media-distractions.txt`. A file is rewritten only when its rule body changed (version line = date + body hash).

## What changes

| uBO | AdGuard |
|---|---|
| `##sel:has-text(x)` | `#?#sel:contains(x)` (extended CSS) |
| `##sel:upward(x)` | `#?#sel:upward(x)` |
| `##:matches-path(re)sel` | `[$path=re]##sel` (see overrides) |
| `##+js(json-prune, a b)` | `#%#//scriptlet('json-prune', 'a b')` |
| `##+js(json-prune-xhr-response, a, , propsToMatch, url:/x)` | `#%#//scriptlet('json-prune-xhr-response', 'a', '', 'url:/x')` |

## Why not agtree output as-is

- agtree emits `ubo-json-prune-xhr-response` with uBO's keyword args (`'propsToMatch', 'url:…'`). AdGuard's signature is positional `(props, required, propsToMatch, stack)`, so `fixScriptlet` rewrites it.
- agtree double-escapes backslashes in `$path` regexes.
- SafariConverterLib only supports a Safari-compatible regex subset in `$path` and no `$path` on `#@#`. Upstream's `/^(?!\/feed\/history).*$/` (lookahead) is overridden to "no path restriction".

## Native vs extension routing (verified in SafariConverterLib 4.3.0 source)

- `##` + `:has()` stays native on Safari 16.4+ (`CosmeticRule.swift`). `#?#`, `#%#` scriptlets, `#$#` and `$path` rules go to the wBlock Scripts extension.
- iOS Home Screen web apps do not run Safari extensions (wBlock issue #483), so only native rules apply there. Custom rules use `##` where possible for this reason.

## Verified

- AdGuard scriptlets 2.6.0 `json-prune` handles `[-]` array wildcards (source check).
- SafariConverterLib README: `$path` supported with the Safari regex subset.
- Output parses with agtree and scriptlets validate (`check.mjs`).
- **Not verified on a device**: behaviour in Safari/iOS. Test after changes.

## wBlock versions

- 3.2.3 (release, Oct 2026): AdGuard converter. This list targets it.
- `main` (Nov 2026): new `wblock-engine` with uBO semantics that normalizes AdGuard syntax back to uBO, so this list should keep working there.
