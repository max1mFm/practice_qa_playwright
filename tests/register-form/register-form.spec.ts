import { test, expect } from '@playwright/test';

test('Should display registration form', async ({ page }) => {
  await page.goto('https://demo.learnwebdriverio.com/register');

  const usernameField = page.getByPlaceholder('Username');
  const emailField = page.getByPlaceholder('Email');
  const passwordField = page.getByPlaceholder('Password');
  const signUpButton = page.getByRole('button', { name: 'Sign up' });

  await expect(usernameField).toBeVisible();
  await expect(emailField).toBeVisible();
  await expect(passwordField).toBeVisible();
  await expect(signUpButton).toBeVisible();
});

test('Should show error on empty form submission', async ({ page }) => {
  await page.goto('https://demo.learnwebdriverio.com/register');

  await page.getByRole('button', { name: 'Sign up' }).click();

  const usernameError = page.getByText("username can't be blank");
  const emailError = page.getByText("email can't be blank");

  await expect(usernameError).toBeVisible();
  await expect(emailError).toBeVisible();
});

test('Should show error when email is invalid', async ({ page }) => {
  await page.goto('https://demo.learnwebdriverio.com/register');

  await page.getByPlaceholder('Username').fill('testuser');
  await page.getByPlaceholder('Email').fill('invalid-email');
  await page.getByPlaceholder('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign up' }).click();

  const errorMessage = page.locator('.error-messages li');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('email');
});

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

