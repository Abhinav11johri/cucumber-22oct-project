import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

export interface CustomWorldContext extends World {
    browser?: Browser;
    context?: BrowserContext;
    page?: Page;
    loginPage?: LoginPage;
    inventoryPage?: InventoryPage;
    cartPage?: CartPage;
    checkoutPage?: CheckoutPage;
    initPages():void;
}

export class CustomWorld extends World implements CustomWorldContext{
     browser?: Browser;
    context?: BrowserContext;
    page?: Page;
    loginPage?: LoginPage;
    inventoryPage?: InventoryPage;
    cartPage?: CartPage;
    checkoutPage?: CheckoutPage;
    constructor(options:IWorldOptions){
        super(options);
    }
    initPages(): void {
        if(!this.page) throw new Error('Page is not initialized. Please ensure the page is created before initializing pages.');
        this.loginPage = new LoginPage(this.page);
        this.inventoryPage = new InventoryPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);

    }
}
 setWorldConstructor(CustomWorld);




