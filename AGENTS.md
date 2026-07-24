# BittBott VS Code Theme — Agent Reference

VS Code color-theme extension. Marketplace listing **"BittBott"**, publisher `bittbott`, first
variant **"BittBott Autumn"** (dark, autumn palette rooted in Gruvbox Dark Hard, evolving into
its own identity). Theme JSON is **generated, never hand-written**.

## Commands (pnpm only — never npm/yarn)

- `pnpm build` — regenerate `themes/bittbott-autumn-color-theme.json` from `src/`
- `pnpm watch` — rebuild on save (pair with the F5 dev host for live preview)
- `pnpm typecheck` — `tsc --noEmit` over `src/` + `scripts/`
- `pnpm package` — build the `.vsix` (vsce; excludes per `.vscodeignore`)

## Architecture — the two-layer palette

- `src/palette.ts` — **the only file allowed to contain hex codes.**
  Layer 1 `raw` (descriptive color names) → Layer 2 roles `syntax` / `ui` (what each color is for).
- `src/workbench.ts` (UI chrome), `src/tokens.ts` (TextMate rules), `src/semantic.ts`
  (LSP semantic tokens) — consume palette roles/raw only, no literals.
- `src/build.ts` — assembles the above into `themes/*.json`. Generated JSON is **committed**
  but never hand-edited; if it drifted from `src/`, someone broke the rule.
- `samples/` — one file per target language; the visual coverage test bed. Deliberately
  **outside tsconfig include** (imports uninstalled packages by design — don't "fix" that).

Retinting a color everywhere = 1 line in `raw`. Changing what a color means = 1 line in a role.
Fixing one language's token = a rule in `tokens.ts`/`semantic.ts` (find scopes via
`Developer: Inspect Editor Tokens and Scopes` in the dev host).

## Repo invariants

- Never hand-edit `themes/*.json` — change `src/` and run `pnpm build`; commit the
  regenerated JSON alongside the source change.
- Both token layers must agree: a styling change in `tokens.ts` usually needs its
  `semantic.ts` counterpart checked (and vice versa).
- Anything added to the repo root must be checked against `.vscodeignore` — the `.vsix`
  must ship only manifest, README, CHANGELOG, LICENSE, icon, and `themes/`.
- `CHANGELOG.md` is the record of what shipped (it's also the marketplace changelog);
  every released change gets an entry.
