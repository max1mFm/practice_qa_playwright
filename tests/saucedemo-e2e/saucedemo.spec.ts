import { test, expect } from "@playwright/test";

import { InventoryPage } from "./pages.Module/InventoryPage";
import { LoginPage } from "./pages.Module/LoginPage";
import { CartPage } from "./pages.Module/CartPage";
import { CheckoutPage } from "./pages.Module/CheckoutPage";
import { CheckoutCompletePage } from "./pages.Module/CheckoutCompletePage";

function getRandomString() {
  return Math.random().toString(36).substring(2, 8);
}

test("E2E: Saucedemo checkout flow", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const checkoutCompletePage = new CheckoutCompletePage(page);

  await loginPage.goto();
  await loginPage.login("standard_user", "secret_sauce");

  const itemName = await inventoryPage.getFirstItemName();
  await inventoryPage.addFirstItemToCart();

  await inventoryPage.goToCart();
  const cartItems = await cartPage.getItemNames();
  expect(cartItems).toContain(itemName);

  await cartPage.clickCheckout();

  await checkoutPage.fillInformation(
    getRandomString(),
    getRandomString(),
    getRandomString()
  );

  const checkoutItems = await checkoutPage.getItemNames();
  expect(checkoutItems).toContain(itemName);

  await checkoutPage.finishCheckout();

  const confirmationText = await checkoutCompletePage.getConfirmationMessage();
  expect(confirmationText).toContain("Thank you for your order!");
});
