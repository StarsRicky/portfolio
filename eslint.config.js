import js from '@eslint/js'
import globals from 'globals'
import ts from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'
import refresh from 'eslint-plugin-react-refresh'

export default ts.config(
  { ignores: ['dist', '.qa', '.npm-cache'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, ...ts.configs.recommended, hooks.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-refresh': refresh },
    rules: { 'react-refresh/only-export-components': ['error', { allowConstantExport: true }] },
  },
)
