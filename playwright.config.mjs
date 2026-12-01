import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './ejemplos',
  workers: 1,
  retries: 0,
  outputDir: 'trabajo/pruebas',
  reporter: 'list',
  use: {
    browserName: 'chromium',
    viewport: { width: 1920, height: 1080 },
    locale: 'es-MX',
    serviceWorkers: 'block',
    video: process.env.RECORD === '1'
      ? { mode: 'on', size: { width: 1920, height: 1080 } }
      : 'off',
    screenshot: 'off',
    trace: 'off'
  }
});
