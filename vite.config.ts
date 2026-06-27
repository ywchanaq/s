/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      // The main entry point that exports your components
      entry: resolve(dirname, 'src/index.ts'),
      name: 'MyVueLib',
      fileName: format => `my-vue-lib.${format}.js`
    },
    rollupOptions: {
      // Ensure you don't bundle Vue itself into your library
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
  test: {
    // We split our test configurations into separate "projects"
    projects: [
      // Project 1: Fast Component Unit Tests using standard DOM simulation (jsdom)
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          // Only match standard spec/test files for unit testing
          include: ['src/**/*.spec.ts', 'src/**/*.test.ts'],
        }
      },
      // Project 2: High-fidelity Storybook testing inside Playwright (your existing setup)
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(dirname, '.storybook')
          })
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{
              browser: 'chromium'
            }]
          }
        }
      }
    ]
  }
});