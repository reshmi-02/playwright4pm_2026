import {test,chromium,Page, expect} from '@playwright/test';

test('popup window',async()=>{

      let chrome =await chromium.launch();
        let context = await chrome.newContext();
        let page1 = await context.newPage();
    
        await page1.goto('https://testautomationpractice.blogspot.com/');
    
    //     await page1.waitForEvent('popup')

    //    await page1.locator('button#PopUp').click();

   let [page2] = await Promise.all([ page1.waitForEvent('popup'),page1.locator('button#PopUp').click()])

     let pages:Page[] = context.pages();  //[page1,page2]
       console.log(pages.length);

    console.log(await page1.title());

    console.log(await page2.title());
    

    for(let window of pages){

        let title = await window.title();
        if(title.includes('Selenium')){

           let download = window.locator("//span[text()='Downloads']");
           await expect(download).toBeVisible();
        }

    }
    

})