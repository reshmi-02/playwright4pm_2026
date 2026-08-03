import {expect, Locator, test} from '@playwright/test';

test('flipkart',async({page})=>{

    await page.goto('https://www.flipkart.com/');

   let searchbox :Locator = page.locator('input[placeholder="Search for Products, Brands and More"]').nth(0);

   await searchbox.fill('smart');

   await searchbox.click();


   let allOptions :Locator = page.locator('form[action="/search"] ul li');
    expect( await allOptions.count()).toBe(8);

    //print all options 
    for(let i=0;i<await allOptions.count();i++){

      let text : string = await  allOptions.nth(i).innerText()
      console.log(text);

      if(text=='smart phones'){
        await allOptions.nth(i).click();
        break;
      }
      

    }

   await page.waitForTimeout(3000);

})


test.only('orange hrm', async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator('input[placeholder="Username"]').fill('Admin');

    await page.locator('input[name="password"]').fill('admin123');

    await page.locator('button[type="submit"]').click();

    await page.locator("//span[text()='PIM']").click();

    await page.locator("div.oxd-select-text").nth(0).click();

    await page.waitForTimeout(4000);

    let alloptions = page.locator('div[role="listbox"] div');
    expect(await alloptions.count()).toBe(7);

    for(let i=0;i<await alloptions.count();i++){
       let text : string =await alloptions.nth(i).innerText();
       console.log(text);
       if(text=='Part-Time Contract'){
        await  alloptions.nth(i).click();
        break;
       }
       
    }
})