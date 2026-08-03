import {expect, Locator, test} from '@playwright/test'


test('multidropdown',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    let multi = page.locator('select[id="colors"]');

    //by visible text 
    // multi.selectOption(['White','Yellow'])

    //value attribute 
    // multi.selectOption(['blue','green'])

    //by label 
    // multi.selectOption([{label:'White'},{label:'Yellow'}])

    //byindex 
    multi.selectOption([{index:0},{index:2}])

    await page.waitForTimeout(3000);

   let options :Locator =  page.locator('select[id="colors"] option');
   expect(await options.count()).toBe(7);

  let alloptiontext :string[] =  (await  options.allTextContents()).map((e)=>{
    return e.trim();
   })

   let sortedOptions = [...alloptiontext].sort()

   console.log(sortedOptions);
   
})