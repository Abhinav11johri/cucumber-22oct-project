import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/custom-world';
import * as testData from '../data/testData.json';

When('User fills shipping info with last name {string} and zip {string}', async function (this: CustomWorld, last: string, zip: string) {
  await this.checkoutPage!.lastNameInput.fill(last);
  await this.checkoutPage!.postalCodeInput.fill(zip);
});

When('User clicks continue shipping', async function (this: CustomWorld) {
  await this.checkoutPage!.continueButton.click();
});

Then('Checkout error banner should display {string}', async function (this: CustomWorld, expectedError: string) {
  await expect(this.checkoutPage!.page.locator('[data-test="error"]')).toHaveText(expectedError);
});

When('User fills complete customer shipping information', async function (this: CustomWorld) {
  await this.checkoutPage!.fillCustomerInformation(
    testData.customerDetails.firstname,
    testData.customerDetails.lastname,
    testData.customerDetails.postalcode
  );
});

Then('Checkout total label should be visible', async function (this: CustomWorld) {
  await expect(this.checkoutPage!.summaryTotalLabel).toBeVisible();
});

Then('Checkout total label should contain {string}', async function (this: CustomWorld, text: string) {
  await expect(this.checkoutPage!.summaryTotalLabel).toContainText(text);
});

When('User completes the order', async function (this: CustomWorld) {
  await this.checkoutPage!.clickFinish();
});

Then('Order completion message should be {string}', async function (this: CustomWorld, expectedText: string) {
  await expect(this.checkoutPage!.completeHeader).toHaveText(expectedText);
});

When('User clicks back to products button', async function (this: CustomWorld) {
  await this.checkoutPage!.backToProductsButton.click();
});