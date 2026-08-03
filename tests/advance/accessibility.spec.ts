import {test,expect} from '@playwright/test';

import AxeBuilder from '@axe-core/playwright';

test('accessibility testing',async({page},testInfo)=>{

    await page.goto('https://demowebshop.tricentis.com/')
    // await page.goto('https://www.w3.org/');

//    let scanResult=  await new AxeBuilder({page}).analyze();
   let scanResult=  await new AxeBuilder({page})
   .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
//    .withRules('duplicate-id')
    .disableRules('duplicate-id')
   .analyze();

   testInfo.attach('Accessibility result : ',{
    body:JSON.stringify(scanResult,null,2),
    contentType:'application/json'
   })

   console.log("Number od violation : ", scanResult.violations.length);
   
})