import { test, expect } from '@playwright/test';

test('UI – search weather by country', async ({ page }) => {

  await page.goto('http://localhost:4200');


  await page.selectOption('.country-select', 'England');

  const loadCountryBtn = page.locator('button.country-button');


  await loadCountryBtn.click();




  await expect(page.locator('.weather-list-result')).toBeVisible();


  await expect(page.locator('.grid-title'))
    .toContainText('Weather Overview');
    await page.screenshot({ path: 'weather1.png' });


});
