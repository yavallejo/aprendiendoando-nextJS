import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // New in eslint-config-next 16; the theme and language code predates them.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
    },
  },
  // .agent(s) hold vendored skills; public/play holds built games.
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/**', '.agent/**', '.agents/**']),
])
