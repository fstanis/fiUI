import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { fileURLToPath } from 'node:url';

const fiuiSrc = fileURLToPath(new URL('../src', import.meta.url));

/**
 * imgcr.sh consumes fiUI. While it lives inside the fiUI repo it resolves the
 * library straight from source; once extracted it becomes a normal `fiui`
 * package dependency and these aliases can be dropped.
 */
export default defineConfig({
  plugins: [preact()],
  resolve: {
    alias: {
      'fiui/theme.css': `${fiuiSrc}/styles/theme.css`,
      fiui: `${fiuiSrc}/index.ts`,
    },
    dedupe: ['preact', 'preact/hooks', 'preact/jsx-runtime', 'preact/compat'],
  },
});
