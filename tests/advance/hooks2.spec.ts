import {test,expect,Page} from '@playwright/test';
let page:Page;

test.beforeEach('test url',async({browser})=>{
    let context =await browser.newContext();
    page = await context.newPage();
    await page.goto('https://demowebshop.tricentis.com/');
})

test('test', async () => {
 
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('laptop');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('paragraph')).toContainText('The product has been added to your shopping cart');
});


test.afterEach('close context',async()=>{
    await page.close();
})