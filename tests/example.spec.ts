import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

test('get started link', async ({ page }) => {
  await page.goto('https://insights.linuxfoundation.org/embed/project/ublue-os-bluefin?widget=issues-resolution&startDate=2025-01-10&endDate=2026-01-10&timeRangeKey=past365days&granularity=monthly');

  await page.screenshot({ path: 'screenshot.png', fullPage: true });

  await expect(page.frameLocator('#chart').getByRole('canvas')).toBeVisible();
  // // Click the get started link.
  // await page.getByRole('link', { name: 'Get started' }).click();

  // // Expects page to have a heading with the name of Installation.
});

