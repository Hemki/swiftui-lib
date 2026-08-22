import { test, expect } from '@playwright/test';

test('docs page loads', async ({ page }) => {
  await page.goto('/docs');

  await expect(page).toHaveTitle(/Hello World/i);
});
