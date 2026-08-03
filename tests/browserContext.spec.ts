import {chromium, test} from '@playwright/test';

test('browser context',async()=>{

   let browser =await  chromium.launch();

   let context = await browser.newContext();

   let page1 = await context.newPage();

   let page2 = await context.newPage();

   await page1.goto('https://www.google.com/');
   console.log(await page1.title());
   

   await page2.goto('https://www.facebook.com/');
   console.log(await page2.title());
   

  let pages = context.pages();
  console.log(pages.length);
  

   await page1.waitForTimeout(3000);

})