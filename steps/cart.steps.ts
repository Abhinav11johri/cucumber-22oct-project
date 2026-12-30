import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/custom-world';

Given('User navigates to the cart page', async function (this: CustomWorld) {
  await this.inventoryPage!.openCart();
});

Then('Cart items list should contain {int} items', async function (this: CustomWorld, count: number) {
  await expect(this.cartPage!.cartItems).toHaveCount(count);
});

When('User removes item from cart review list', async function (this: CustomWorld) {
  await this.cartPage!.removeButton.click();
});

When('User clicks continue shopping', async function (this: CustomWorld) {
  await this.cartPage!.clickContinueShopping();
});

When('User clicks checkout button', async function (this: CustomWorld) {
  await this.cartPage!.clickCheckOut();
});