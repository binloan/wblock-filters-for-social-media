# wBlock Filters for Social Media

A filter list for [wBlock](https://github.com/0xCUB3/wBlock) (Safari on iPhone, iPad and Mac) that hides feeds, Reels, Shorts and recommendations on social media, so you can still use the sites without the endless scroll.

It is the excellent [uBlock Origin Filters for Social Media](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media) by Bevíz László, converted to the AdGuard syntax wBlock understands (including scriptlets).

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

Instagram Reels and YouTube Shorts (bottom-bar buttons, feed suggestions, direct pages) are additionally covered by hand-written rules in [`custom/`](custom/), because upstream only partly covers them on mobile.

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

## Update the list

Manual only. Requires Node 22+. Details and the `/sync-filters` Claude Code command: [docs/update-manually.md](docs/update-manually.md).

```sh
cd scripts
npm ci
npm run sync    # fetch upstream + convert into dist/
npm run check   # validate
```

## Limits

- Targets wBlock 3.2.x (AdGuard syntax). Not for uBlock Origin / uBO Lite: use the [original list](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media) there.
- Home Screen web apps on iOS run without Safari extensions: only native hide rules apply there, not scriptlets or extended CSS. See [docs/install-on-iphone.md](docs/install-on-iphone.md#home-screen-web-apps-pwas).
- Class names on Instagram and Facebook change often. A rule can stop working until upstream updates it.
- Rule problems on the sites themselves belong [upstream](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media/issues); conversion problems belong here.
- Rule behaviour is checked by parsing, not on a real device.

## License and credits

Scripts and docs: [MIT](LICENSE). Filter rules: MIT, © Bevíz László (upstream) and © Gijsdev (YouTube Shorts). Full notices in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Built on [wBlock](https://github.com/0xCUB3/wBlock), [AdGuard SafariConverterLib](https://github.com/AdguardTeam/SafariConverterLib) and [AdGuard AGTree](https://github.com/AdguardTeam/tsurlfilter/tree/master/packages/agtree). Not affiliated with any of them.
