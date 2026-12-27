# imgcr.sh

A client-side image compressor and EXIF stripper — the first real consumer of
[`fiUI`](../README.md). Everything is built from fiUI components; app code is
just composition, mock data, and a little layout CSS.

## Running

```bash
bun install
bun run dev        # vite dev server
bun run build      # production build into dist/
bun run typecheck  # tsc --noEmit
```

## fiUI dependency

While this app lives inside the fiUI repo it resolves the library straight from
source via aliases in [`vite.config.ts`](vite.config.ts) (`fiui` → `../src`).
When it moves to its own repo, drop those aliases and add `fiui` as a normal
package dependency — the imports (`import { Button } from 'fiui'`,
`import 'fiui/theme.css'`) stay identical.

## Structure

| Path                     | Role                                            |
| ------------------------ | ----------------------------------------------- |
| `src/App.tsx`            | Shell: `MenuBar` + `Tabs` + `StatusBar`, routing |
| `src/screens/`           | One component per tab (compress / strip / help) |
| `src/components/`        | App-specific composition (e.g. `ResultsFooter`) |
| `src/data.ts`            | Mock queue data                                 |
| `src/styles/`            | Global reset + app layout CSS module            |
