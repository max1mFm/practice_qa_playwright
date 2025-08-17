import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('button', { name: 'Switch between dark and light' }).click();
  await page.getByRole('button', { name: 'Switch between dark and light' }).click();
});

test('in the navigation open documentation and click on the link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByText('PlaywrightDocsAPINode.jsNode.').click();
  await page.getByRole('link', { name: 'Playwright logo Playwright' }).click();
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.locator('div').filter({ hasText: /^npmyarnpnpmnpx playwright testyarn playwright testpnpm exec playwright test$/ }).getByRole('tab').nth(1).click();
  await page.locator('div').filter({ hasText: /^npmyarnpnpmnpx playwright testyarn playwright testpnpm exec playwright test$/ }).getByRole('tab').nth(2).click();
  await page.getByRole('link', { name: 'What\'s next', exact: true }).click();
  await page.getByRole('link', { name: 'System requirements', exact: true }).click();
  await page.getByRole('link', { name: 'Running the Example Test in UI Mode', exact: true }).click();
});