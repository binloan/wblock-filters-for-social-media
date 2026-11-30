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
