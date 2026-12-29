import { After, AfterAll, Before, BeforeAll, Status, setWorldConstructor } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium, Page } from "@playwright/test";
import { existsSync, mkdirSync } from "fs";
import { join } from "path";
import { CustomWorld } from "./world";

let browser: Browser;

setWorldConstructor(CustomWorld);

BeforeAll(async function () {
  browser = await chromium.launch({
    headless: process.env.HEADLESS !== "false"
  });
});

Before(async function (this: CustomWorld) {
  const context: BrowserContext = await browser.newContext({
    baseURL: "https://www.saucedemo.com",
    viewport: { width: 1280, height: 720 }
  });

  const page: Page = await context.newPage();
  this.initialize(page, context);
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const outputDirectory = join(process.cwd(), "test-results");
    if (!existsSync(outputDirectory)) {
      mkdirSync(outputDirectory, { recursive: true });
    }

    const screenshot = await this.page.screenshot({
      path: join(
        outputDirectory,
        `${scenario.pickle.name.replace(/[^a-z0-9]/gi, "-")}.png`
      ),
      fullPage: true
    });

    await this.attach(screenshot, "image/png");
  }

  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
