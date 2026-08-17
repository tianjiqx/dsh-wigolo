import { defineConfig } from 'tsdown'
import { readFileSync, renameSync, writeFileSync } from 'node:fs'

export default defineConfig([
  {
    // Host half: one bundled ESM file; runtime deps stay external (bare specifiers).
    entry: { index: 'src/index.ts' },
    outDir: 'lib',
    format: 'esm',
    dts: false, // d.ts come from tsc -p tsconfig.build.json
    platform: 'node',
    unbundle: false,
  },
  {
    // Browser half: a single IIFE wrapped into the window.__ModuleLoader__.load
    // registration the dsh web shell expects (see @linxin666/dsh-ssh lib/client.js).
    entry: { client: 'src/client/index.ts' },
    outDir: 'lib',
    format: 'iife',
    platform: 'browser',
    minify: false,
    globalName: '__dshWigoloClient',
    output: { globals: { react: 'react', 'react-dom/client': 'react_dom_client', 'react/jsx-runtime': 'react_jsx_runtime' } },
    onSuccess: () => {
      const body = readFileSync('lib/client.iife.js', 'utf8')
      const wrapped = 'window.__ModuleLoader__.load({\n\tid: "dsh-wigolo",\n\tfactory: () => ((typeof __dshWigoloClient !== "undefined") ? __dshWigoloClient : undefined)\n});\n'
      writeFileSync('lib/client.js', body + '\n' + wrapped)
      renameSync2()
      function renameSync2(): void {
        try { renameSync('lib/client.iife.js', 'lib/client.iife.js.bak') } catch { /* already renamed */ }
      }
    },
  },
])
