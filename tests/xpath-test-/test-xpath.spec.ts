import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) => {
    const url = route.request().url();
    const blockedResources = [
      'doubleclick.net',
      'googlesyndication.com',
      'adservice.google.com',
      'adsystem.com',
      'adnxs.com',
      'ads.yahoo.com',
      '/ads/',
      'facebook.net/ads',
    ];

    if (blockedResources.some(resource => url.includes(resource))) {
      return route.abort(); 
    }

    return route.continue(); 
  });

  await page.goto('https://demoqa.com/');

  await page.evaluate(() => {
  const adBlock = document.querySelector('#RightSide_Advertisement');
    if (adBlock) {
    adBlock.remove();
    }
  });

});

test("Text Box", async ({ page }) => {

  await page.goto('https://demoqa.com/text-box'); 

  await page.locator('//input[@id="userName"]').fill("TestUser");
  await page.locator('//input[@id="userEmail"]').fill("test@gmail.com");
  await page.locator('//textarea[@id="currentAddress"]').fill("Kyiv");
  await page.locator('//textarea[@id="permanentAddress"]').fill("Snovsk");
  await page.locator('//button[@id="submit"]').click();

  await expect(page.locator('//div[@id="output"]//p[@id="name"]')).toContainText("Name:TestUser");
  await expect(page.locator('//div[@id="output"]//p[@id="email"]')).toContainText("test@gmail.com");
  await expect(page.locator('//p[@id="currentAddress"]')).toContainText("Kyiv");
  await expect(page.locator('//p[@id="permanentAddress"]')).toContainText("Snovsk");
});


test("Check Box", async ({ page }) => {
  await page.goto("https://demoqa.com/checkbox");

  await page.locator('//button[@title="Expand all"]').click();
  await page.locator("//label[.//span[text()='Notes']]").click();

  await expect(page.locator('//div[@id="result"]')).toContainText("notes");
});


test("Radio Button", async ({ page }) => {
  await page.goto("https://demoqa.com/radio-button");

  await page.locator('//label[@for="yesRadio"]').click();
  await expect(page.locator('//span[@class="text-success"]')).toHaveText("Yes");

  await page.locator('//label[@for="impressiveRadio"]').click();
  await expect(page.locator('//span[@class="text-success"]')).toHaveText("Impressive");

  await page.locator('//label[@for="noRadio"]').isDisabled();
});


test('Buttons', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');

  await page.dblclick('//button[@id="doubleClickBtn"]');
  await expect(page.locator('//p[@id="doubleClickMessage"]')).toHaveText('You have done a double click');

  await page.click('//button[@id="rightClickBtn"]', { button: 'right' });
  await expect(page.locator('//p[@id="rightClickMessage"]')).toHaveText('You have done a right click');

  await page.click('//button[text()="Click Me"]');
  await expect(page.locator('//p[@id="dynamicClickMessage"]')).toContainText('You have done a dynamic click');
});
