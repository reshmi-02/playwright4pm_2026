import {chromium, test,Page, expect} from '@playwright/test'

test('tabs',async()=>{

    let chrome =await chromium.launch();
    let context = await chrome.newContext();
    let page1 = await context.newPage();

    await page1.goto('https://testautomationpractice.blogspot.com/');

//     await context.waitForEvent('page');

//    await page.locator('button[onclick="myFunction()"]').click();


  let [page2]  = await  Promise.all([ context.waitForEvent('page'),page1.locator('button[onclick="myFunction()"]').click()])

  await page1.waitForTimeout(2000);


  let pages:Page[] = context.pages();  //[page1,page2]
    console.log(pages.length);

    //approach1 
    // let page1Title =await pages[0].title();
    // expect(page1Title).toBe('Automation Testing Practice')
    // let page2title = await pages[1].title();
    // expect(page2title).toBe('SDET-QA Blog')

    //aproach2 
    let page1Title =await page1.title();
    expect(page1Title).toBe('Automation Testing Practice')
    let page2title = await page2.title();
    expect(page2title).toBe('SDET-QA Blog')

})