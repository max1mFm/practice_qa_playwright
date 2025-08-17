import { test, expect } from '@playwright/test';

const baseURL = 'https://demo.learnwebdriverio.com';

function getEmailInput(page) {
  return page.locator('input[placeholder="Email"]');
}
function getPasswordInput(page) {
  return page.locator('input[placeholder="Password"]');
}
function getSignInButton(page) {
  return page.locator('button:has-text("Sign in")');
}
function getUsernameInput(page) {
  return page.locator('input[placeholder="Username"]');
}
function getSignUpButton(page) {
  return page.locator('button:has-text("Sign up")');
}
function getNewArticleButton(page) {
  return page.locator('a[href="/editor"]');
}
function fillArticleForm(page, title, description, body, tags) {
  return Promise.all([
    page.locator('input[placeholder="Article Title"]').fill(title),
    page.locator('input[placeholder="What\'s this article about?"]').fill(description),
    page.locator('textarea[placeholder="Write your article (in markdown)"]').fill(body),
    page.locator('input[placeholder="Enter tags"]').fill(tags),
    page.locator('button:has-text("Publish Article")').click()
  ]);
}

async function registerOrLogin(page) {
  await page.goto(`${baseURL}/login`);
  await getEmailInput(page).fill('userTest@example.com');
  await getPasswordInput(page).fill('strongPassword123');
  await getSignInButton(page).click();

  const errorMsg = await page.locator('.error-messages li').first().isVisible();
  if (errorMsg) {
    await page.goto(`${baseURL}/register`);
    await getUsernameInput(page).fill('userTest');
    await getEmailInput(page).fill('userTest@example.com');
    await getPasswordInput(page).fill('strongPassword123');
    await getSignUpButton(page).click();
  }
}

test('should create 3 articles and verify in Your Feed', async ({ page }) => {
  await registerOrLogin(page);

  const articlesData = [
    { title: 'Test Article 1', desc: 'Desc 1', body: 'Content 1', tags: 'tag1' },
    { title: 'Test Article 2', desc: 'Desc 2', body: 'Content 2', tags: 'tag2' },
    { title: 'Test Article 3', desc: 'Desc 3', body: 'Content 3', tags: 'tag3' },
  ];

  for (const article of articlesData) {
    await getNewArticleButton(page).click();
    await fillArticleForm(page, article.title, article.desc, article.body, article.tags);
    await expect(page.locator('h1')).toHaveText(article.title);
  }

  await page.locator('a.nav-link', { hasText: 'Home' }).click();
  await page.locator('a.nav-link', { hasText: 'userTest' }).click();
  await page.locator('a', { hasText: 'My Articles' }).click();

  for (const article of articlesData) {
    await expect(page.locator('h1', { hasText: article.title }).first()).toBeVisible();
  }
});
