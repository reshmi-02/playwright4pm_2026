import {expect, test} from '@playwright/test'

test('cookies',async({browser})=>{

    let context = await browser.newContext();

    let page = await context.newPage();

    //add a cookie
    context.addCookies([
        {
        name:'MyCookies',
        value:'12348',
        url:'https://testautomationpractice.blogspot.com/'
        
    }
    ])

    await page.goto('https://testautomationpractice.blogspot.com/');

   let allcookies = await context.cookies(); //[{}]
   console.log(allcookies);
   console.log(allcookies[0]);
   console.log(allcookies.length);
   expect(allcookies[0].name).toBe('MyCookies')


   //delete cookie
   await context.clearCookies();
   allcookies= await context.cookies();
    console.log(allcookies);;
    expect(allcookies.length).toBe(0);
    
    
})