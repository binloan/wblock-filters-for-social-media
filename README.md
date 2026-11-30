# wBlock social-media filters

Hides feeds, Reels, Shorts and recommendations on Instagram, Facebook, YouTube, Reddit, X, Twitch and LinkedIn in **wBlock** (Safari on iPhone, iPad, Mac).

Based on [BevizLaszlo/UBlock-Filters-for-Social-Media](https://github.com/BevizLaszlo/UBlock-Filters-for-Social-Media) (uBO syntax), converted to the AdGuard syntax wBlock understands, including scriptlets. A daily GitHub Action keeps it current.

## Quick start

1. Publish this repo on GitHub (public).
2. In wBlock, add this custom list URL:
   `https://raw.githubusercontent.com/<user>/<repo>/main/dist/social-media-distractions.txt`
3. Apply changes, then enable the wBlock Scripts extension in Safari.

Per-platform lists (`instagram.txt`, `youtube.txt`, ...) are in [`dist/`](dist/).

## Docs

- [Install on iPhone](docs/install-on-iphone.md)
- [Keep rules current](docs/keep-updated.md)
- Agents: [AGENTS.md](AGENTS.md)

## Rebuild locally

```sh
cd scripts && npm ci
npm run sync    # fetch upstream + convert
npm run check   # validate
```

Rules © Bevíz László, MIT. See [upstream/LICENSE](upstream/LICENSE).
