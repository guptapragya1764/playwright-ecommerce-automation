import { Page, Locator } from '@playwright/test';

export class InventoryPage {

    readonly heading: Locator;
    readonly products: Locator;

    constructor(private readonly page: Page) {

        this.heading = page.locator('[data-test="title"]');

        this.products = page.locator(
            '[data-test="inventory-item"]'
        );
    }
}