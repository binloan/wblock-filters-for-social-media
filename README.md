# wBlock Filters for Social Media

A filter list for [wBlock](https://github.com/0xCUB3/wBlock) (Safari on iPhone, iPad and Mac) that hides feeds, Reels, Shorts and recommendations on social media, so you can still use the sites without the endless scroll.

It is the excellent [uBlock Origin Filters for Social Media](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media) by Bevíz László, converted to the AdGuard syntax wBlock understands (including scriptlets), and kept in sync automatically.

## What it hides

| Platform | Hidden |
|---|---|
| Instagram | "Suggested" posts, Threads in feed, Reels buttons |
| YouTube | Home feed, Shorts, side and end-screen recommendations |
| Facebook | Home feed, stories, Reels / Groups / Events buttons |
| Reddit | Home, Popular, All, Explore feeds, trending searches, suggested posts |
| X | Home timeline |
| Twitch | Home feed, recommended channels |
| LinkedIn | Feed |

## Add to wBlock

Use one of these URLs as a custom list:

| List | URL |
|---|---|
| Everything | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/social-media-distractions.txt` |
| Instagram | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/instagram.txt` |
| YouTube | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/youtube.txt` |
| Facebook | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/facebook.txt` |
| Reddit | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/reddit.txt` |
| X | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/x.txt` |
| Twitch | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/twitch.txt` |
| LinkedIn | `https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/linkedin.txt` |

Then apply changes in wBlock and enable the **wBlock Scripts** extension in Safari. Step by step: [docs/install-on-iphone.md](docs/install-on-iphone.md).

## How it stays current

A GitHub Action runs daily: fetch upstream, convert, validate, commit if changed. wBlock picks up the new file on its own update schedule. Setup and alternatives (manual, Claude Code `/sync-filters`): [docs/keep-updated.md](docs/keep-updated.md).

## Build locally

Requires Node 22+.

```sh
cd scripts
npm ci
npm run sync    # fetch upstream + convert into dist/
npm run check   # validate
```

## Limits

- Targets wBlock 3.2.x (AdGuard syntax). Not for uBlock Origin / uBO Lite: use the [original list](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media) there.
- Class names on Instagram and Facebook change often. A rule can stop working until upstream updates it.
- Rule problems on the sites themselves belong [upstream](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media/issues); conversion problems belong here.
- Rule behaviour is checked by parsing, not on a real device.

## License and credits

Scripts, workflow and docs: [MIT](LICENSE). Filter rules: MIT, © Bevíz László (upstream) and © Gijsdev (YouTube Shorts). Full notices in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Built on [wBlock](https://github.com/0xCUB3/wBlock), [AdGuard SafariConverterLib](https://github.com/AdguardTeam/SafariConverterLib) and [AdGuard AGTree](https://github.com/AdguardTeam/tsurlfilter/tree/master/packages/agtree). Not affiliated with any of them.
