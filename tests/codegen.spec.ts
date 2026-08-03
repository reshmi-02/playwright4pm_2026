import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  // await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('paragraph')).toContainText('The product has been added to your shopping cart');
});