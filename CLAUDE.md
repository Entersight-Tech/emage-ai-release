# Emage AI release repo

Read [RULES.md](RULES.md) before changing anything. This repo is written for the public: no source code, no internal details.

- Notes live in `releases/`. `CHANGELOG*.md`, `releases.json` and the marked part of `README*.md` are generated: run `node scripts/release.mjs build`, never edit them by hand.
- Run `node scripts/release.mjs check` before every commit. It needs Node 18 or newer and no install.
- A push to `main` publishes a GitHub Release for every version that has none yet.
