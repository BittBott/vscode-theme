import { raw, syntax } from './palette'

export interface TokenRule {
  name?: string
  scope: string | string[]
  settings: { foreground?: string; fontStyle?: string }
}

export const tokenColors: TokenRule[] = [
  // ── Universal scopes (every grammar) ──────────────────────────────
  {
    name: 'Comments',
    scope: ['comment', 'punctuation.definition.comment'],
    settings: { foreground: syntax.comment, fontStyle: 'italic' },
  },
  {
    name: 'Strings',
    scope: ['string', 'string.quoted', 'string.template'],
    settings: { foreground: syntax.string },
  },
  {
    name: 'String escapes & template expressions',
    scope: [
      'constant.character.escape',
      'punctuation.definition.template-expression.begin',
      'punctuation.definition.template-expression.end',
    ],
    settings: { foreground: syntax.stringEscape },
  },
  {
    name: 'Regular expressions',
    scope: 'string.regexp',
    settings: { foreground: syntax.stringEscape },
  },
  {
    name: 'Numbers',
    scope: 'constant.numeric',
    settings: { foreground: syntax.number },
  },
  {
    name: 'Language constants (true, null, undefined, None)',
    scope: 'constant.language',
    settings: { foreground: syntax.constant },
  },
  {
    name: 'Booleans — true',
    scope: 'constant.language.boolean.true',
    settings: { foreground: syntax.booleanTrue, fontStyle: 'bold' },
  },
  {
    name: 'Booleans — false',
    scope: 'constant.language.boolean.false',
    settings: { foreground: syntax.booleanFalse, fontStyle: 'bold' },
  },
  {
    // JSON scopes true/false/null as one token; YAML and Rust don't split
    // true from false either. They all take the "true" treatment.
    name: 'Booleans grammars cannot split',
    scope: ['constant.language.boolean', 'constant.language.bool', 'constant.language.json'],
    settings: { foreground: syntax.booleanTrue, fontStyle: 'bold' },
  },
  {
    name: 'Other constants, enum members',
    scope: ['constant.other', 'variable.other.enummember', 'support.constant'],
    settings: { foreground: syntax.constant },
  },
  {
    name: 'Keywords',
    scope: ['keyword', 'keyword.control'],
    settings: { foreground: syntax.keyword },
  },
  {
    name: 'Storage (const, let, function, class, def, async)',
    scope: ['storage', 'storage.type', 'storage.modifier'],
    settings: { foreground: syntax.keyword },
  },
  {
    name: 'Operators',
    scope: 'keyword.operator',
    settings: { foreground: syntax.operator },
  },
  {
    name: 'Functions & methods',
    scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'],
    settings: { foreground: syntax.func },
  },
  {
    name: 'Types, classes, interfaces',
    scope: [
      'entity.name.type',
      'entity.name.class',
      'entity.other.inherited-class',
      'support.class',
      'support.type',
    ],
    settings: { foreground: syntax.type, fontStyle: 'bold' },
  },
  {
    name: 'Primitive types',
    scope: ['support.type.primitive', 'keyword.type'],
    settings: { foreground: syntax.type },
  },
  {
    name: 'Variables',
    scope: ['variable', 'meta.definition.variable.name'],
    settings: { foreground: syntax.variable },
  },
  {
    name: 'Parameters',
    scope: 'variable.parameter',
    settings: { foreground: syntax.parameter, fontStyle: 'italic' },
  },
  {
    name: 'this / self / super',
    scope: 'variable.language',
    settings: { foreground: syntax.constant, fontStyle: 'italic' },
  },
  {
    name: 'Object properties',
    scope: [
      'variable.other.property',
      'variable.other.object.property',
      'support.variable.property',
      'meta.object-literal.key',
    ],
    settings: { foreground: syntax.property },
  },
  {
    name: 'Punctuation',
    scope: ['punctuation', 'meta.brace'],
    settings: { foreground: syntax.punctuation },
  },
  {
    name: 'Tags (HTML/JSX/XML)',
    scope: 'entity.name.tag',
    // settings: { foreground: syntax.tag },
    settings: { foreground: raw.blue},
    // settings: { foreground: raw.yellowDim },
  },
  {
    name: 'Tag punctuation (angle brackets)',
    scope: 'punctuation.definition.tag',
    settings: { foreground: syntax.punctuation },
  },
  {
    name: 'Tag attributes',
    scope: 'entity.other.attribute-name',
    settings: { foreground: syntax.attribute, fontStyle: 'italic' },
  },
  {
    name: 'Invalid / illegal',
    scope: ['invalid', 'invalid.illegal'],
    settings: { foreground: syntax.invalid },
  },
  // ── TypeScript / JavaScript / JSX ─────────────────────────────────
  {
    name: 'TS decorators',
    scope: ['meta.decorator', 'punctuation.decorator', 'meta.decorator entity.name.function'],
    settings: { foreground: syntax.decorator },
  },
  {
    name: 'JSX/TSX component tags (vs. lowercase HTML tags)',
    scope: 'support.class.component',
    settings: { foreground: syntax.component },
  },
  // ── CSS / SCSS ────────────────────────────────────────────────────
  {
    name: 'CSS property names',
    scope: 'support.type.property-name.css',
    settings: { foreground: syntax.cssProperty },
  },
  {
    name: 'CSS property values',
    scope: 'support.constant.property-value.css',
    settings: { foreground: syntax.variable },
  },
  {
    name: 'CSS units',
    scope: 'keyword.other.unit',
    settings: { foreground: syntax.number },
  },
  {
    name: 'CSS class selectors',
    scope: 'entity.other.attribute-name.class.css',
    settings: { foreground: syntax.func },
  },
  {
    name: 'CSS id selectors',
    scope: 'entity.other.attribute-name.id.css',
    settings: { foreground: syntax.decorator },
  },
  {
    name: 'CSS pseudo classes/elements',
    scope: [
      'entity.other.attribute-name.pseudo-class.css',
      'entity.other.attribute-name.pseudo-element.css',
    ],
    settings: { foreground: syntax.type },
  },
  {
    name: 'CSS hex colors',
    scope: 'constant.other.color',
    settings: { foreground: syntax.constant },
  },
  {
    name: 'SCSS variables ($x)',
    scope: ['variable.scss', 'variable.sass'],
    settings: { foreground: syntax.scssVariable },
  },
  {
    name: 'SCSS built-in functions',
    scope: ['support.function.misc.scss', 'support.function.scss'],
    settings: { foreground: syntax.func },
  },
  // ── Python ────────────────────────────────────────────────────────
  {
    name: 'Python docstrings (distinct from comments AND strings)',
    scope: 'string.quoted.docstring',
    settings: { foreground: syntax.docstring, fontStyle: 'italic' },
  },
  {
    name: 'Python f-string placeholders',
    scope: ['constant.character.format.placeholder', 'punctuation.definition.interpolation'],
    settings: { foreground: syntax.stringEscape },
  },
  {
    name: 'Python decorators',
    scope: [
      'entity.name.function.decorator.python',
      'meta.function.decorator.python punctuation.definition.decorator.python',
    ],
    settings: { foreground: syntax.decorator },
  },
  {
    name: 'Python dunder methods',
    scope: ['support.function.magic.python', 'support.variable.magic.python'],
    settings: { foreground: syntax.func, fontStyle: 'italic' },
  },
  // ── Markdown ──────────────────────────────────────────────────────
  {
    name: 'Markdown headings',
    scope: ['markup.heading', 'entity.name.section.markdown', 'punctuation.definition.heading.markdown'],
    settings: { foreground: raw.orange, fontStyle: 'bold' },
  },
  {
    name: 'Markdown bold',
    scope: 'markup.bold',
    settings: { foreground: raw.fg0, fontStyle: 'bold' },
  },
  {
    name: 'Markdown italic',
    scope: 'markup.italic',
    settings: { fontStyle: 'italic' },
  },
  {
    name: 'Markdown code (inline + fenced)',
    scope: ['markup.inline.raw', 'markup.fenced_code.block'],
    settings: { foreground: raw.aqua },
  },
  {
    name: 'Markdown links',
    scope: ['markup.underline.link', 'string.other.link.title.markdown', 'string.other.link.description'],
    settings: { foreground: raw.blue },
  },
  {
    name: 'Markdown blockquotes',
    scope: 'markup.quote',
    settings: { foreground: raw.gray, fontStyle: 'italic' },
  },
  {
    name: 'Markdown list bullets',
    scope: 'punctuation.definition.list.begin.markdown',
    settings: { foreground: raw.orange },
  },
  // ── YAML ──────────────────────────────────────────────────────────
  {
    name: 'YAML keys',
    scope: 'entity.name.tag.yaml',
    settings: { foreground: syntax.tag },
  },
  {
    name: 'YAML anchors & aliases',
    scope: [
      'entity.name.type.anchor.yaml',
      'variable.other.alias.yaml',
      'punctuation.definition.anchor.yaml',
      'punctuation.definition.alias.yaml',
    ],
    settings: { foreground: syntax.constant },
  },
  // ── TOML ──────────────────────────────────────────────────────────
  {
    name: 'TOML keys',
    scope: 'support.type.property-name.toml',
    settings: { foreground: syntax.tag },
  },
  // ── JSON (keys cycle by nesting depth) ────────────────────────────
  {
    name: 'JSON keys — depth 1',
    scope: 'source.json meta.structure.dictionary.json support.type.property-name.json',
    settings: { foreground: raw.yellow },
  },
  {
    name: 'JSON keys — depth 2',
    scope:
      'source.json meta.structure.dictionary.json meta.structure.dictionary.json support.type.property-name.json',
    settings: { foreground: raw.blueDim },
  },
  {
    name: 'JSON keys — depth 3+',
    scope:
      'source.json meta.structure.dictionary.json meta.structure.dictionary.json meta.structure.dictionary.json support.type.property-name.json',
    settings: { foreground: raw.orange },
  },
]
