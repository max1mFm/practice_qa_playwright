import { test, expect } from '@playwright/test';

test(
  "Title text",
  { tag: ["@order", ] }, 
  async ({ page }) => {
  await page.goto('https://coffee-cart.app/');
  await page.locator('[data-test="Espresso"]').click();
});

test('should display exactly 9 coffee items in the list',
  { tag: ["@order", "@list"]}, 
  async ({ page }) => {
  await page.goto('https://coffee-cart.app');
  const coffeeItems = await page.locator('ul[data-v-a9662a08] li[data-v-a9662a08]');
  const count = await coffeeItems.count();
  expect(count).toBe(9);
});

test('test',
  { tag: ["@order", "@checkout"]}, 
  async ({ page }) => {
  await page.goto('https://coffee-cart.app/');
  await page.getByRole('heading', { name: 'Espresso $' }).click();
  await page.locator('[data-test="Espresso"]').click();
  await page.getByRole('heading', { name: 'Espresso Macchiato $' }).click({ button: 'right'});
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="Cappuccino"]').click();
  await page.getByRole('button', { name: 'Nah, I\'ll skip.' }).click();
  await page.locator('[data-test="checkout"]').click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('test1');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('testtestmai.com');
  await page.getByLabel('Promotion message').click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByLabel('Promotion message').click();
  await page.locator('div').filter({ hasText: /^Email$/ }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('test12');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('testtest@mai.com');
  await page.getByRole('checkbox', { name: 'Promotion checkbox' }).check();
  await page.getByRole('button', { name: 'Submit' }).click();
});