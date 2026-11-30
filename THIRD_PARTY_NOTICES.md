# Third-party notices

## Filter rules (derived work)

The rules in `upstream/filterlist.txt` and the converted lists in `dist/` come from:

**uBlock Origin Filters for Social Media**
https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media
Licensed under the MIT License. Full text: [upstream/LICENSE](upstream/LICENSE).

```
MIT License

Copyright (c) 2025 Bevíz László
```

That list's YouTube Shorts section is itself taken from:

**gijsdev/ublock-hide-yt-shorts**
https://github.com/gijsdev/ublock-hide-yt-shorts
Licensed under the MIT License. Copyright (c) 2022 Gijsdev.

The conversion to AdGuard syntax (this repository) changes syntax only, plus the
overrides listed in `scripts/overrides.json`.

## Build-time tools (not redistributed)

Used by `scripts/` to convert and validate rules. They are installed from npm on
demand and are not copied into this repository or into `dist/`.

| Package | License |
|---|---|
| `@adguard/agtree` | MIT |
| `@adguard/scriptlets` | GPL-3.0 (used only to validate scriptlet names) |

## Software the lists are written for

Not included here, listed for reference only:

- [wBlock](https://github.com/0xCUB3/wBlock): GPL-3.0
- [AdGuard SafariConverterLib](https://github.com/AdguardTeam/SafariConverterLib): GPL-3.0
- [AdGuard Scriptlets](https://github.com/AdguardTeam/Scriptlets): GPL-3.0

This project is not affiliated with or endorsed by wBlock, AdGuard, uBlock Origin or any of the listed platforms. Instagram, Facebook, YouTube, Reddit, X, Twitch and LinkedIn are trademarks of their owners.
