import {chromium, test} from '@playwright/test'

test('browser setting',async()=>{

   // let browser = await chromium.launch({headless:false});
   // let context =await browser.newContext({
   //  viewport:{width:1000,height:700},
   //  locale:'it-IT',
   //  ignoreHTTPSErrors:true
   // });
    let browser = await chromium.launch();
   let context =await browser.newContext();
   let page = await context.newPage();

   await page.goto('https://expired.badssl.com/');

   await page.waitForTimeout(3000);
   


})