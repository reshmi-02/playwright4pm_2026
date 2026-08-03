import {expect, Locator, test} from '@playwright/test'

test('get element by tag with id' , async({page})=>{

    await page.goto('https://www.google.com/');

   let input : Locator =  page.locator('textarea#APjFqb');
   await input.fill('playwright');

   let data :string= await input.inputValue();
    console.log(data);

   expect(data).toBe('playwright');
    
})


test('get element by tag with class ', async({page})=>{

    await page.goto('https://www.google.com/');

   let search : Locator =  page.locator('textarea.gLFyf');
   await search.fill('playwright');

})


test('get element by tag with other attributes ', async({page})=>{

    await page.goto('https://www.google.com/');

   let search : Locator =  page.locator('textarea[title="Search"]');
   await search.fill('playwright');

})




test('get element by tag with multiple attributes ', async({page})=>{

    await page.goto('https://www.google.com/');

   let search : Locator =  page.locator('textarea[title="Search"][name="q"]');
   await search.fill('playwright');

})


test('get element by tag with contains attributes ', async({page})=>{

    await page.goto('https://www.google.com/');

   let gmail : Locator =  page.locator('a[href*="mail.google.com/mail/&ogbl"]');
   await gmail.click();

})


test('get element by tag with starts with attributes ', async({page})=>{

    await page.goto('https://www.google.com/');

   let gmail : Locator =  page.locator('a[href^="https://mail.google.com/mail/&"]');
   await gmail.click();

})

test('get element by tag with ends with attributes ', async({page})=>{

    await page.goto('https://www.google.com/');

   let gmail : Locator =  page.locator('a[href$="/mail.google.com/mail/&ogbl"]');
   await gmail.click();

})

test('get element by tag with or operator ', async({page})=>{

    await page.goto('https://www.google.com/');

   let gmail : Locator =  page.locator('a[href^="https://mail.google.com/mail/&"],[aria-label="Gm "]');
   await gmail.click();

})

test('get element by tag with not method ', async({page})=>{

    await page.goto('https://www.google.com/');

   let gmail : Locator =  page.locator('a[href^="https://mail.google.com/mail/&"]:not(disabled)');
   await gmail.click();

})


test.only('get element by pseudo selector methods ', async({page})=>{

    await page.goto('https://www.google.com/');

   let elements : Locator =  page.locator('#gb>div'); //4 1-0,2=1,3=2,4=3 

   let element1 :Locator =  elements.nth(1);

   await expect(element1).toBeVisible();

   let element2 : Locator = elements.first();
   await expect(element2).toBeVisible();

   let element3 : Locator = elements.last();
   await expect(element3).toBeVisible()
})

