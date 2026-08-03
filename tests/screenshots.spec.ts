import {test,expect} from '@playwright/test';

test('screenshots',async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');

    let date = new Date();

    //page screen shot 
    // await page.screenshot({path:`tests/screenshots/pagescreenshot${date.getMilliseconds()}.png`});

    //fullpage 
    // await page.screenshot({path:`tests/screenshots/fullPageScreenshot${date.getMilliseconds()}.png`,fullPage:true});

    //specific element screenshot
    // let img = page.getByAltText('Tricentis Demo Web Shop');
    // await img.screenshot({path:`tests/screenshots/specificElementScreenshot${date.getMilliseconds()}.png`})
    
    //specific part screenshot 
    let part = page.locator('div.header');
    await part.screenshot({path:`tests/screenshots/specificPartScreenshot${date.getMilliseconds()}.png`})
    
})


test.only('screenshot demo',async({page})=>{
   
      await page.goto('https://demowebshop.tricentis.com/');
      await page.locator('#small-searchterms').click();
      await page.locator('#small-searchterms').fill('laptop');
      await page.getByRole('button', { name: 'Search' }).click();
      await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    //   await page.getByRole('button', { name: 'Add to cart' }).click();
      await expect(page.getByRole('paragraph')).toContainText('The product has been added to your shopping cart');

})