import {expect, Locator, test} from '@playwright/test';

test('get element by self' , async({page})=>{
    await page.goto('https://www.google.com/');

   let element :Locator= page.locator("//header[@id='gb']/self::*");
   await expect(element).toBeVisible();
})
