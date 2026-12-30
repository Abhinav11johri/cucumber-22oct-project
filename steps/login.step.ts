import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/custom-world'

Given('User navigates to the login page', async function (this: CustomWorld) {
    await this.loginPage!.navigate();
});

When('User logs in with {string} and {string}', async function (this: CustomWorld, user: string, pass: string) {
    await this.loginPage!.login(user, pass);
});

When('User enters username {string} without password', async function (this: CustomWorld, user: string) {
    await  this.loginPage!.usernameInput.fill(user);
});

When('User clicks login button', async function (this: CustomWorld) {
    await this.loginPage!.loginButton.click();
});

Then('Login error message should be visible', async function (this: CustomWorld) {
    await expect(this.loginPage!.errorMessage).toBeVisible();
});

Then('Login error message should match {string}', async function (this: CustomWorld, message: string) {
    const errorMessage = await this.loginPage!.getElementText(this.loginPage!.errorMessage);
    expect(errorMessage).toBe(message);
});

Then('Username input placeholder should be {string}', async function (this: CustomWorld, expectedPlaceholder: string) {
await expect(this.loginPage!.usernameInput).toHaveAttribute('placeholder', expectedPlaceholder);
});

Then('Password input placeholder should be {string}', async function (this: CustomWorld, expectedPlaceholder: string) {
  await expect(this.loginPage!.passwordInput).toHaveAttribute('placeholder', expectedPlaceholder);
});