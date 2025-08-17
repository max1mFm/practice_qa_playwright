import { test, expect } from '@playwright/test';

test('Should register and redirect to feed with tags and articles', async ({ page }) => {
  const timestamp = Date.now();
  await page.goto('https://demo.learnwebdriverio.com/register');

  await page.getByPlaceholder('Username').fill(`Test2`);
  await page.getByPlaceholder('Email').fill(`userTest@gmail.com`);
  await page.getByPlaceholder('Password').fill('strongPassword123');
  await page.getByRole('button', { name: 'Sign up' }).click();

  await expect(page.getByText('A place to share your knowledge.')).toBeVisible();

  await expect(page.getByRole('link', { name: 'Your Feed' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Global Feed' })).toBeVisible();

  await expect(page.getByText('Popular Tags')).toBeVisible();

  await expect(page.locator('article-preview')).toBeVisible();
});

test('Login if needed, then create new article and verify on Home page', async ({ page }) => {
  await page.goto('https://demo.learnwebdriverio.com');

  const isLoggedIn = await page.getByRole('link', { name: 'New Article' }).isVisible();

  if (!isLoggedIn) {
    await page.getByRole('link', { name: 'Sign in' }).click();

    await page.getByPlaceholder('Email').fill('userTest@example.com');
    await page.getByPlaceholder('Password').fill('strongPassword123');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();
  }

  await page.getByRole('link', { name: 'New Article' }).click();

  const title = `Test Article ${Date.now()}`;
  await page.getByPlaceholder('Article Title').fill(title);
  await page.getByPlaceholder("What's this article about?").fill('Article for Playwright test');
  await page.getByPlaceholder('Write your article (in markdown)').fill('This is a test article content.');
  await page.getByPlaceholder('Enter tags').fill('playwright,test');

  await page.getByRole('button', { name: 'Publish Article' }).click();

  await page.getByRole('link', { name: 'Home' }).click();

  await expect(page.getByRole('heading', { name: title })).toBeVisible();
});
