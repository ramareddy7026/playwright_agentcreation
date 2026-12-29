import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  retries: 0,
  reporter: [["html", { outputFolder: "reports/playwright-html", open: "never" }]],
  use: {
    baseURL: "https://www.saucedemo.com",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    headless: true
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});
