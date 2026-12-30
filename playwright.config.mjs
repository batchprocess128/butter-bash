import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  projects: [
    { name: 'phone', use: { browserName: 'webkit', viewport: { width: 390, height: 844 } } },
    { name: 'tablet', use: { browserName: 'webkit', viewport: { width: 1180, height: 820 } } },
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
  ],
})
