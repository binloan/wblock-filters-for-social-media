# Install on iPhone

## 1. Get the list URL

wBlock loads custom lists from a URL. This repo is public at https://github.com/binloan/wblock-filters-for-social-media, so the list URL is:

```
https://raw.githubusercontent.com/binloan/wblock-filters-for-social-media/main/dist/social-media-distractions.txt
```

Per platform instead: use `instagram.txt`, `facebook.txt`, `youtube.txt`, `reddit.txt`, `x.txt`, `twitch.txt` or `linkedin.txt`. Use either the combined list or single ones, not both.

No GitHub? Save a file from `dist/` to iCloud Drive / Files and import it in wBlock as a file. File imports do not auto-update.

## 2. Add it in wBlock

1. wBlock → Filters → add a custom list.
2. Choose **URL**, paste the link, confirm.
3. Run **Apply** so Safari reloads the rules.

Menu labels can differ between wBlock versions.

## 3. Turn on the script part

Removing Instagram's "Suggested posts" and several hide rules need the scripts extension.

1. iOS Settings → Apps → Safari → Extensions → **wBlock Scripts** → on, allow on all websites (or at least the sites in the list).
2. Keep wBlock's per-site switches on for those sites.

## 4. Updates

wBlock re-downloads the list on its update schedule, but the file only changes when the repo owner rebuilds it ([docs/update-manually.md](update-manually.md)).

## Notes

- Use one content blocker only. Disable uBlock Origin Lite and similar when testing.
- Instagram and Facebook use obfuscated class names that change. If something comes back, wait for the upstream fix; an update of the list fixes it once upstream does.
- YouTube: the Shorts shelf is also hidden on the watch-history page (upstream's exception cannot be expressed in Safari).

## Home Screen web apps (PWAs)

On iOS, a site added to the Home Screen as a **web app** runs without Safari extensions, so wBlock Scripts does nothing there. Only rules wBlock compiles into Safari's native content blocker still apply.

- **Works in web apps:** plain hide rules, including the Instagram Reels and YouTube Shorts rules in [`custom/`](../custom/) (buttons and feed items).
- **Safari only:** scriptlets (Instagram "suggested" removal) and extended-CSS rules (`:contains`, `:upward`). `npm run check` prints how many rules fall into each group.

For full coverage, add the site to the Home Screen with **Open as Web App** turned off (iOS 26): it then opens in Safari and wBlock works normally. This workaround comes from the wBlock maintainer ([issue #483](https://github.com/0xCUB3/wBlock/issues/483)); I have not verified it on a device.

Background: [WebKit bug 238151](https://bugs.webkit.org/show_bug.cgi?id=238151), [wBlock #144](https://github.com/0xCUB3/wBlock/issues/144).
