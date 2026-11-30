# Project rules for agents

- Output lists are **AdGuard syntax** for wBlock 3.2.3 (SafariConverterLib + AdGuard scriptlets). No uBO-only operators in `dist/`.
- Hand-written rules live in `custom/<platform>.txt` (AdGuard syntax) and are appended to that platform on build. Upstream syncs never touch them.
- Never hand-edit `dist/`; change `scripts/build.mjs` or `scripts/overrides.json`, then rebuild.
- `$path` regex must be Safari-safe (no lookaround or backrefs). `scripts/check.mjs` enforces it.
- Keep upstream attribution: `upstream/LICENSE` and the header line in `dist/`.
- Save every external download under `tmp/` and list it in `docs/data/SOURCES.md`.
- Run `node scripts/check.mjs` before every commit that touches `dist/` or `scripts/`.
- `codestyle/STYLE.md` does not exist yet; scripts are plain ESM Node, no build step.
- Keep `THIRD_PARTY_NOTICES.md`, `README.md` credits and the `dist/` header license line in sync when sources or dependencies change.
- Repo is public: no personal data in files or commits (author uses a GitHub noreply address).
