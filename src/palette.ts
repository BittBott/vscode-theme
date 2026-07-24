// Layer 1 — raw colors. The ONLY place hex codes live in this repo.
// Names describe the color, never its job.
export const raw = {
  bg0: '#1d2021', // hard-dark editor background
  bg1: '#282828', // raised surfaces (sidebar, panels, widgets)
  bg2: '#3c3836', // highlights, borders
  bg3: '#504945', // selections
  bg4: '#665c54', // faint foreground (whitespace, inactive line numbers)
  fg0: '#fbf1c7', // brightest text (active selections, bold markup)
  fg1: '#ebdbb2', // main text
  fg2: '#d5c4a1', // secondary text
  fg3: '#bdae93', // tertiary text, punctuation
  fg4: '#a89984', // muted text
  gray: '#928374', // comments
  red: '#fb4934',
  green: '#b8bb26',
  yellow: '#fabd2f',
  blue: '#83a598',
  purple: '#d3869b',
  aqua: '#8ec07c',
  orange: '#fe8019',
  redDim: '#cc241d',
  greenDim: '#98971a',
  yellowDim: '#d79921',
  blueDim: '#458588',
  purpleDim: '#b16286',
  aquaDim: '#689d6a',
  orangeDim: '#d65d0e',
} as const

// Append a two-hex-digit alpha to a color, e.g. withAlpha(raw.orange, '30').
export const withAlpha = (hex: string, alpha: string): string => `${hex}${alpha}`

// Layer 2 — roles: what each color is FOR. Everything outside this file
// consumes roles (or raw for one-off surfaces), so retinting = 1 line here.
export const syntax = {
  keyword: raw.red,
  operator: raw.orange,
  string: raw.green,
  stringEscape: raw.orange,
  number: raw.orange,
  constant: raw.purple,
  func: raw.yellow,
  type: raw.aqua,
  variable: raw.fg1,
  parameter: raw.fg2,
  property: raw.blue,
  scssVariable: raw.purple,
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
