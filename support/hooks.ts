import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from './custom-world';
import { Config } from '../config/env.config';
import { Logger } from '../utils/Logger';

setDefaultTimeout(30 * 1000);

Before(async function (this: CustomWorld) {
  Logger.info('Initializing browser context and page session');
  this.browser = await chromium.launch({
    headless: Config.headless,
  });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  this.initPages();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    Logger.error(`Scenario failed: ${scenario.pickle.name}. Capturing screenshot.`);
    const screenshot = await this.page.screenshot({
      path: `reports/screenshots/${scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_')}.png`,
      fullPage: true,
    });
    await this.attach(screenshot, 'image/png');
  }

  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});