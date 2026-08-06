import { syntax } from './palette'

type Style = string | { foreground?: string; italic?: boolean; bold?: boolean }

export const semanticTokenColors: Record<string, Style> = {
  // Standard types (TS server, Pylance, rust-analyzer, …)
  namespace: syntax.variable,
  module: syntax.variable,
  class: { foreground: syntax.type, bold: true },
  interface: { foreground: syntax.type, bold: true },
  struct: { foreground: syntax.type, bold: true },
  enum: { foreground: syntax.type, bold: true },
  enumMember: syntax.constant,
  type: { foreground: syntax.type, bold: true },
  typeParameter: { foreground: syntax.type, italic: true },
  parameter: { foreground: syntax.parameter, italic: true },
  variable: syntax.variable,
  // Every `const` lands here (TS marks them all readonly), so this tints most
  // identifiers in modern TS — its color must stay quieter than true constants.
  'variable.readonly': syntax.constVariable,
  'variable.defaultLibrary': syntax.constant,
  property: syntax.property,
  'property.readonly': { foreground: syntax.property, italic: true },
  function: syntax.func,
  'function.defaultLibrary': syntax.func,
  method: syntax.func,
  decorator: syntax.decorator,
  event: syntax.property,
  macro: syntax.decorator,
  // Pylance-specific
  selfParameter: { foreground: syntax.constant, italic: true },
  clsParameter: { foreground: syntax.constant, italic: true },
  magicFunction: { foreground: syntax.func, italic: true },
  builtinConstant: syntax.constant,
}
