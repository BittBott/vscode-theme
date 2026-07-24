import { mkdirSync, writeFileSync } from 'node:fs'
import { workbenchColors } from './workbench'
import { tokenColors } from './tokens'
import { semanticTokenColors } from './semantic'

const theme = {
  $schema: 'vscode://schemas/color-theme',
  name: 'BittBott Autumn',
  type: 'dark',
  semanticHighlighting: true,
  colors: workbenchColors,
  tokenColors,
  semanticTokenColors,
}

mkdirSync('themes', { recursive: true })
const out = 'themes/bittbott-autumn-color-theme.json'
writeFileSync(out, JSON.stringify(theme, null, 2) + '\n')
console.log(
  `${out}: ${Object.keys(workbenchColors).length} workbench colors, ` +
    `${tokenColors.length} token rules, ${Object.keys(semanticTokenColors).length} semantic rules`,
)
