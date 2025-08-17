import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async getItemNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async getItemCount(): Promise<number> {
    return this.page.locator('.cart_item').count();
  }

  async clickCheckout() {
    await this.page.locator('[data-test="checkout"]').click();
  }

  async removeItemByName(itemName: string) {
    const itemLocator = this.page.locator('.cart_item').filter({
      hasText: itemName,
    });
    await itemLocator.locator('button[data-test^="remove-"]').click();
  }
}
