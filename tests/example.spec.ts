import { test, expect } from '@playwright/test';


test('should not search when city is empty', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.click('button:has-text("Search")');

 
  await expect(page.locator('.weather-result')).not.toBeVisible();
  await page.screenshot({ path: 'weather2.png' });
});