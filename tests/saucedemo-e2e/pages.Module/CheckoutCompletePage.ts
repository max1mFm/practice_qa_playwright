import { Page } from '@playwright/test';

export class CheckoutCompletePage {
  constructor(private page: Page) {}

  async getConfirmationMessage(): Promise<string> {
    return this.page.textContent('.complete-header');
  }
}
