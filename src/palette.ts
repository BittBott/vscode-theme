// Layer 1 — raw colors. The ONLY place hex codes live in this repo.
// Names describe the color, never its job.
export const raw = {
  bg0: '#1c1613', // hard-dark editor background (warm espresso)
  bg1: '#28201a', // raised surfaces (sidebar, panels, widgets)
  bg2: '#3c322b', // highlights, borders
  bg3: '#50423a', // selections
  bg4: '#665549', // faint foreground (whitespace, inactive line numbers)
  maple0: '#2b1916', // ruddy chrome slab (sidebar, activity bar)
  maple1: '#351d18', // raised chrome band (section headers, sticky scroll)
  maple2: '#3a2019', // chrome row hover
  maple3: '#4d2a1e', // chrome row selection, tree guides
  fg0: '#fbf1c7', // brightest text (active selections, bold markup)
  fg1: '#ebdbb2', // main text
  fg2: '#d5c4a1', // secondary text
  fg3: '#bdae93', // tertiary text, punctuation
  fg4: '#a89984', // muted text
  gray: '#8d7e6b', // comments (warm driftwood)
  red: '#fb4934',
  green: '#a3a84f',
  yellow: '#e6b450',
  blue: '#78a3bf',
  purple: '#d3869b',
  aqua: '#85ad8c',
  orange: '#fe8019',
  apricot: '#e39b57',
  rust: '#d5643c',
  mint: '#4ade80',
  scarlet: '#ff4d4d',
  lavender: '#b498dd',
  orchid: '#c08bb8', // dusty mauve-violet
  redDim: '#cc241d',
  greenDim: '#7f8b38',
  yellowDim: '#c9962e',
  blueDim: '#45789e',
  purpleDim: '#b16286',
  aquaDim: '#5f9172',
  orangeDim: '#d65d0e',
} as const

// Append a two-hex-digit alpha to a color, e.g. withAlpha(raw.orange, '30').
export const withAlpha = (hex: string, alpha: string): string => `${hex}${alpha}`

// Layer 2 — roles: what each color is FOR. Everything outside this file
// consumes roles (or raw for one-off surfaces), so retinting = 1 line here.
export const syntax = {
  keyword: raw.rust,
  operator: raw.orange,
  string: raw.apricot,
  stringEscape: raw.rust,
  number: raw.orange,
  constant: raw.purple,
  booleanTrue: raw.mint,
  booleanFalse: raw.scarlet,
  constVariable: raw.redDim,
  func: raw.yellow,
  type: raw.aquaDim,
  variable: raw.fg1,
  parameter: raw.fg2,
  property: raw.blue,
  cssProperty: raw.blueDim,
  scssVariable: raw.redDim,
  tag: raw.aqua,
  component: raw.yellow,
  attribute: raw.green,
  comment: raw.gray,
  docstring: raw.greenDim,
  decorator: raw.orange,
  punctuation: raw.fg3,
  invalid: raw.red,
} as const

export const ui = {
  accent: raw.orange,
  background: raw.bg0,
  surface: raw.bg1,
  overlay: raw.bg2,
  chrome: raw.maple0,
  chromeElevated: raw.maple1,
  listHover: raw.maple2,
  listSelection: raw.maple3,
  border: raw.bg2,
  foreground: raw.fg1,
  muted: raw.fg4,
  selection: raw.bg3,
  error: raw.red,
  warning: raw.yellow,
  info: raw.blue,
  hint: raw.aqua,
  added: raw.green,
  modified: raw.aqua,
  deleted: raw.red,
  conflict: raw.orange,
  link: raw.blue,
} as const
