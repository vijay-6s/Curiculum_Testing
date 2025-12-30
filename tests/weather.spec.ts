import { test, expect } from '@playwright/test';

test('search weather for a city', async ({ page }) => {

  await page.goto('http://localhost:4200');


  await page.fill(
    'input[placeholder="Enter city or select from available cities"]',
    'Chennai'
  );


  await page.click('button:has-text("Search")');




  await expect(page.locator('.weather-result')).toBeVisible();


  await expect(page.locator('.weather-info-card h3'))
    .toHaveText(/Chennai/i);
await page.screenshot({ path: 'weather.png' });


});




