# Changelog

## Unreleased

- Workbench coverage for newer VS Code surfaces: chat & agent sessions, inline
  chat, command center, quick input, minimap, sticky scroll (Modern UI-ready).
- Palette shift toward autumn (informed by Dark Autumn Frost and Paddy
  Grizzly/Wolf): warm espresso background ramp, rust keywords, apricot strings,
  antique-gold yellow, olive green, sage aqua, frost blue, driftwood comments.
- Boolean literals get their own voice: bold mint `true` / scarlet `false`
  where grammars split the pair (TS/JS/JSX/TSX and friends); JSON, YAML, and
  Rust booleans take the mint treatment as a group.
- `const`/readonly variables and SCSS `$variables` distinguished in dim red.
- Named types, classes, interfaces, and enums now render bold in deep sage;
  generic type parameters stay italic.
- HTML/JSX tag names shifted to frost blue; JSON key depth cycling now runs
  antique gold → dim frost blue → orange.

## 0.1.0 — 2026-07-23

- Initial release: **BittBott Autumn** (dark).
- Full workbench pass: chrome, terminal ANSI ×16, diff/merge, git decorations,
  diagnostics, find/bracket highlights.
- Token coverage: universal scopes + per-language rules for TS/JS/JSX,
  CSS/SCSS, Python, HTML, Markdown, YAML, JSON (depth-cycled keys), TOML.
- Semantic token support (TS server + Pylance types).
