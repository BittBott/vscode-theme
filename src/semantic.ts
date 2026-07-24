import { syntax } from './palette'

type Style = string | { foreground?: string; italic?: boolean; bold?: boolean }

export const semanticTokenColors: Record<string, Style> = {
  // Standard types (TS server, Pylance, rust-analyzer, …)
  namespace: syntax.variable,
  module: syntax.variable,
  class: syntax.type,
  interface: syntax.type,
  struct: syntax.type,
  enum: syntax.type,
  enumMember: syntax.constant,
  type: syntax.type,
  typeParameter: { foreground: syntax.type, italic: true },
  parameter: { foreground: syntax.parameter, italic: true },
  variable: syntax.variable,
  'variable.readonly': syntax.constant,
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
