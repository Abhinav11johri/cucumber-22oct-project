import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/custom-world';

Then('Product catalog header should be {string}', async function (this: CustomWorld, expectedTitle: string) {
  await expect(this.inventoryPage!.pageTitle).toBeVisible();
  await expect(this.inventoryPage!.pageTitle).toHaveText(expectedTitle);
});

When('User adds {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage!.addProductToCart(productName);
});

When('User removes {string} from the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage!.removeProductFromCart(productName);
});

Then('Cart badge count should display {string}', async function (this: CustomWorld, count: string) {
  await expect(this.inventoryPage!.header.cartBadge).toHaveText(count);
});

Then('Cart badge should not be visible', async function (this: CustomWorld) {
  await expect(this.inventoryPage!.header.cartBadge).not.toBeVisible();
});

When('User triggers logout from side navigation', async function (this: CustomWorld) {
  await this.inventoryPage!.logout();
});