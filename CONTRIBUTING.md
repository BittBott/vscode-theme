# Contributing to BittBott

Thanks for wanting to help make this theme better. Most contributions are one of two things:
reporting a badly-colored token, or fixing one. Both are genuinely easy here — the whole repo
is built around making color changes one-line affairs.

## Setup

Requirements: Node ≥ 20 and [pnpm](https://pnpm.io) (this repo is pnpm-only — no npm/yarn).

```sh
pnpm install
pnpm build       # regenerates themes/bittbott-autumn-color-theme.json from src/
```

For live iteration: run `pnpm watch` in a terminal, open this folder in VS Code, and press
**F5**. An Extension Development Host window opens with the theme installed and the `samples/`
folder loaded. Every save under `src/` rebuilds the JSON and the dev host re-applies it within
about a second.

## How the theme is put together

- **`src/palette.ts`** is the single source of truth and the only file allowed to contain hex
  codes. Layer 1 (`raw`) names the colors; layer 2 (`syntax`, `ui`) assigns them meaning.
- **`src/workbench.ts`** maps roles onto VS Code's UI chrome; **`src/tokens.ts`** holds the
  TextMate scope rules; **`src/semantic.ts`** holds the semantic-token (LSP) rules.
- **`themes/*.json` is generated.** Never edit it by hand — change `src/`, run `pnpm build`,
  and commit the regenerated JSON together with the source change.

Which file to touch:

| You want to… | Edit |
|---|---|
| Adjust a color everywhere it appears | `src/palette.ts` layer 1 (`raw`) |
| Change what a color is used for | `src/palette.ts` layer 2 (`syntax`/`ui`) |
| Fix one language's badly-colored token | `src/tokens.ts` (or `src/semantic.ts`) |
| Fix a UI surface (tabs, terminal, diffs…) | `src/workbench.ts` |

## Reporting a token-coverage bug

The gold-standard bug report contains three things:

1. **A minimal code snippet** and the language it's in.
2. **A screenshot** of how it renders.
3. **The scope inspector output**: put your cursor on the bad token and run
   `Developer: Inspect Editor Tokens and Scopes` from the Command Palette. Paste the
   "textmate scopes" list (and the "semantic token type" line if present).

With those three, the fix is usually a one-line rule change. Without the scopes, we're guessing.

## Fixing one yourself

1. Reproduce it in the dev host — add a construct to the relevant `samples/` file if none
   exercises it yet (sample additions are welcome in the same PR).
2. Use the scope inspector to identify the scope, then add/adjust a rule in `src/tokens.ts`
   (TextMate) or `src/semantic.ts` (if the inspector shows a semantic token type — semantic
   wins over TextMate when a language server is running, so check both layers agree).
3. Reference palette **roles**, never hex codes, in rule settings.
4. `pnpm typecheck && pnpm build`, eyeball the result in the dev host, commit source + the
   regenerated JSON.

## PR checklist

- [ ] `pnpm typecheck` passes
- [ ] `pnpm build` run; regenerated `themes/*.json` committed with the change
- [ ] No hex codes outside `src/palette.ts`
- [ ] Checked in the F5 dev host against `samples/`
- [ ] `CHANGELOG.md` entry added under an "Unreleased" heading for user-visible changes

## Style notes

Color taste is subjective; this theme has a deliberate one (warm, autumn, Gruvbox-rooted).
PRs that fix coverage gaps or accessibility problems are very likely to land. PRs that
re-litigate the palette's aesthetics probably won't — but forks are what MIT licenses are for.
