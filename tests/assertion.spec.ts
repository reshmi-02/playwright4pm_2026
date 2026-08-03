import {expect, test} from '@playwright/test';

test('hard assert',async ({page})=>{

    await page.goto('https://www.google.com/');

    await expect(page).toHaveURL('https://www.google.com/'); //hard assert

    await expect(page).toHaveTitle('Google'); //hard assert
})  


test('soft assert' , async ({page})=>{

    await page.goto('https://www.facebook.com/');

   await  expect.soft(page).toHaveURL('https://www.facebook.com/');

   await expect.soft(page).toHaveTitle('Facebook');

})