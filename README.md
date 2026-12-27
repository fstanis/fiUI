# fiUI

A small Preact component library for my pet projects. Monospace (IBM Plex Mono),
warm off-white surfaces, dark-red accent — derived from the `imgcr.sh` / `imgvw.sh`
design system.

## Install

It's consumed straight from source, so the peer deps must be present in the app:

```bash
bun add preact @preact/signals
```

Install a commit-pinned GitHub dependency with `bun add 'github:<owner>/fiUI#<commit-sha>'`
and commit your application's lockfile. CI can then use `bun install --frozen-lockfile`.
Workspace and local paths also work for development. Import the theme once at your
app root, then use components anywhere:

```tsx
import 'fiui/theme.css';
import { Button, DropZone, SegmentedControl } from 'fiui';

export function App() {
  return <Button variant="primary">download all (.zip)</Button>;
}
```

`fiui/theme.css` defines every design token as a CSS custom property on `:root`.
Override a token in your own stylesheet to re-skin the whole library:

```css
:root {
  --fi-accent: #2f6f4f;
  --fi-accent-hover: #245740;
}
```

## Components

| Group      | Components                                                       |
| ---------- | ---------------------------------------------------------------- |
| Foundation | `Text`, `Panel`, `Field`                                         |
| Actions    | `Button`, `Link`, `SegmentedControl`, `Tabs`                     |
| Inputs     | `TextField`, `TextArea`, `Select`, `Menu`, `DropZone`, `Stepper` |
| Data       | `DataTable`, `KeyValueList`, `ProgressBar`, `Stat`               |
| Feedback   | `Badge`, `Spinner`, `Kbd`, `Callout`, `Modal`                    |
| Chrome     | `MenuBar`, `Toolbar`, `StatusBar`                                |

Every component is typed and takes a `class` prop for one-off overrides. Interactive
components (`SegmentedControl`, `Tabs`, `Select`, `DropZone`, `Modal`) are controlled —
`Modal` renders nothing while `isOpen` is false and calls `onDismiss` on backdrop click
or Escape.

### TextArea

`TextArea` forwards native textarea attributes and events, including `onInput`,
`onChange`, and `onPaste`. Use a linked `<label>` or `aria-label` for its name:

```tsx
<label for="notes">Notes</label>
<TextArea id="notes" value={notes} onInput={(event) => setNotes(event.currentTarget.value)} />
```

`ref` targets the native textarea for `focus()`, `select()`, and `setSelectionRange()`.
`class` also targets the textarea, so classes can override height, borders, and
`resize`; the default spans its container, shows four rows, and resizes vertically.
`invalid` follows TextField's border and `aria-invalid` convention. Native
`aria-invalid` can override the accessibility attribute.

`readOnly` keeps focus, selection, copying, and native paste events available;
`disabled` uses native disabled behavior. The component never reads the clipboard
or changes read-only content. Consumers handle paste actions and controlled state.

### Bundled fonts

`fiui/theme.css` loads package-local IBM Plex Mono WOFF2 files for regular (400),
medium (500), and semibold (600), with `font-display: swap` and the existing
monospace fallbacks. No Google Fonts request or install-time font download is needed.
Bundlers resolve and emit the relative asset URLs from the installed source package.

The complete upstream faces include Latin, Greek, and Cyrillic coverage; other
glyphs use fallback fonts. Font attribution and the SIL Open Font License travel
with the assets in `src/styles/fonts/`. Applications own same-origin serving and
offline caching of the emitted assets.

## Storybook

Every component has stories, plus foundation pages for colors and typography and an
`App Chrome` pattern composing the pieces into a full window.

```bash
bun run storybook        # dev server on :6006
bun run build-storybook  # static build into storybook-static/
```

## Scripts

```bash
bun run typecheck        # tsc --noEmit
bun run lint             # eslint
bun run format           # prettier --write
```
