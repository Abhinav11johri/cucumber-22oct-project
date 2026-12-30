import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/custom-world';
import * as testData from '../data/testData.json';

// Matches both "credential" and "credentials" to prevent singular/plural typos
Given(/User is logged in with standard credentials?/, async function (this: CustomWorld) {
  await this.loginPage!.navigate();
  await this.loginPage!.login(testData.validUser, testData.validPassword);
});

// Handles regex patterns passed as strings, e.g. "/.*inventory.html/"
Then('Current URL should match {string}', async function (this: CustomWorld, pattern: string) {
  const cleanPattern = pattern.replace(/^\/|\/$/g, '');
  await expect(this.page!).toHaveURL(new RegExp(cleanPattern));
});

// Handles exact URL matching
Then('Current URL should match exact {string}', async function (this: CustomWorld, expectedUrl: string) {
  await expect(this.page!).toHaveURL(expectedUrl);
});