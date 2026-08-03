import {test,expect} from '@playwright/test';


let datas :string[] = ['laptop','gift card','smartphone'];

for(let data of datas){
    test(`search item ${data}`,async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
      await page.locator('#small-searchterms').click();
      await page.locator('#small-searchterms').fill(data);
      await page.getByRole('button', { name: 'Search' }).click();
       expect(page.locator('h2.product-title a').nth(0)).toContainText(data,{ignoreCase:true})
    
    })
}