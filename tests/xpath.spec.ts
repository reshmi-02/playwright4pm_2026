import {expect, Locator, test} from '@playwright/test';

test('get element by attribute',async({page})=>{

    await page.goto('https://www.google.com/');

   await page.locator('//textarea[@title="Search"]').fill('xpath');

})

test('get element by visibletext' , async({page})=>{
    await page.goto('https://www.google.com/');

    await page.locator("//a[text()='Gmail']").click();

})


test('get element by contains' , async({page})=>{
    await page.goto('https://www.google.com/');
    let element = page.locator("//textarea[contains(@title,'arc')]");
  await expect(element).toBeVisible();

    await page.locator("//a[contains(text(),'ai')]").click();

  
})


test('get element by last method' , async({page})=>{
    await page.goto('https://www.google.com/');

   let element : Locator =  page.locator("//header[@id='gb']/div[last()]");
   await expect(element).toBeVisible();
})



test.only('get element by position method' , async({page})=>{
    await page.goto('https://www.google.com/');

   let element : Locator =  page.locator("//header[@id='gb']/div[position()='2']");
   await expect(element).toBeVisible();
})