import { test, expect } from "@playwright/test";

test("User can sign in successfully", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");

  await page.locator('input[placeholder="Email"]').fill("testbytest@test.com");
  await page.locator('input[placeholder="Password"]').fill("strongPassword123");
  await page.locator("button.btn").click();
});

test("User can register successfully if not signed in", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");

  const username = `userTEst`;
  const email = `testbytest@test.com`;
  const password = "strongPassword123!";

  await page.locator('input[placeholder="Username"]').fill(username);
  await page.locator('input[placeholder="Email"]').fill(email);
  await page.locator('input[placeholder="Password"]').fill(password);
  await page.locator("button.btn").click();
});

test("filtering of article tags", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/");

  await page.waitForSelector(".tag-list");
  await page.locator('a[href="/tag/cool"]').click();

  const articles = page.locator(".article-preview");
  await expect(articles.first()).toBeVisible();

  const articleCount = await articles.count();

  for (let i = 0; i < articleCount; i++) {
    const tagList = articles.nth(i).locator(".tag-list");

    await expect(tagList).toBeVisible();

    const tagTexts = await tagList.locator("li span").allTextContents();

    expect(tagTexts.map((tag) => tag.trim())).toContain("cool");
  }ц
});

test("update user settings form", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/settings");

  await page
    .locator('input[placeholder="URL of profile picture"]')
    .fill("https://example.com/avatar.png");
  await page.locator('input[placeholder="Your username"]').fill("newUsername");
  await page
    .locator('textarea[placeholder="Short bio about you"]')
    .fill("This is a short bio.");
  await page.locator('input[placeholder="Email"]').fill("user@example.com");
  await page.locator('input[placeholder="Password"]').fill("strongPassword123");
});
