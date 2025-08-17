import { Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addItemToCartByName(itemName: string) {
    const itemLocator = this.page.locator('.inventory_item').filter({
      hasText: itemName,
    });
    await itemLocator.locator('button').click();
  }

  async getFirstItemName(): Promise<string> {
    const text = await this.page.locator('.inventory_item_name').first().textContent();
    return text ?? ''; 
  }

  async addFirstItemToCart() {
    await this.page.locator('button[data-test^="add-to-cart"]').first().click();
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

async getCartItemCount(): Promise<number> {
  const badge = this.page.locator('.shopping_cart_badge');
  if (await badge.count() === 0) {
    return 0;
  }
  const text = await badge.textContent();
  return text ? parseInt(text) : 0;
}
}
