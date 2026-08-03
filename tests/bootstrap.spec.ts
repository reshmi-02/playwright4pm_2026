import {Locator, test} from '@playwright/test';

test('bootstrap dropdown', async({page})=>{

    await page.goto('https://seleniumpractise.blogspot.com/2016/08/bootstrap-dropdown-example-for-selenium.html#');

   let button :Locator =  page.locator('#menu1');
    await button.click();

   let allOptions :Locator[]=await  page.locator('ul[role="menu"] a').all();

   for(let option of allOptions){

      let text :string=await  option.innerText();

      if(text=='HTML'){
        console.log(text);
        await  option.click();
        
      }

   }
})


