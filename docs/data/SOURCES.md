# External sources

| Source | Used for |
|---|---|
| https://raw.githubusercontent.com/BevizLaszlo/UBlock-Filters-for-Social-Media/main/filterlist.txt (saved as `upstream/filterlist.txt`) | Rules converted into `dist/`. |
| https://raw.githubusercontent.com/BevizLaszlo/UBlock-Filters-for-Social-Media/main/LICENSE (saved as `upstream/LICENSE`) | MIT attribution. |
| https://github.com/0xCUB3/wBlock (README, `Adblock_Comparison.md`, `Packages/wblock-engine`, tag 3.2.3) | Checking which syntax wBlock supports and how releases differ. |
| https://raw.githubusercontent.com/AdguardTeam/SafariConverterLib/master/README.md | `$path` and cosmetic-rule limits in Safari. |
| npm `@adguard/agtree` 4.4.x, `@adguard/scriptlets` 2.6.x | Rule conversion and validation; scriptlet source read to confirm `[-]` support. |
| https://github.com/gijsdev/ublock-hide-yt-shorts (LICENSE.md via GitHub API) | Confirming the MIT license and copyright holder of the YouTube Shorts rules that upstream includes. |
| https://github.com/0xCUB3/wBlock/issues/483 and /144 (GitHub API) | Why rules do not apply in iOS Home Screen web apps and the maintainer's workaround. |
| https://bugs.webkit.org/show_bug.cgi?id=238151 | WebKit report on extensions and content blockers in standalone web apps. |
| AdguardTeam/SafariConverterLib tag v4.3.0, `Sources/ContentBlockerConverter/Rules/CosmeticRule.swift` (read, not built) | Which cosmetic rules are native vs extension. |
| GitHub license API for wBlock, SafariConverterLib, AdGuard npm packages (`package.json`) | License review for `THIRD_PARTY_NOTICES.md`. |
