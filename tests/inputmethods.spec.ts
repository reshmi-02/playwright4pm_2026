import {expect, Locator, test} from '@playwright/test';

test('input actions',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

   let name : Locator=  page.getByPlaceholder('Enter Name'); //input 

  await  expect(name).toBeVisible();

  await expect(name).toBeEnabled();

   expect(await name.getAttribute('maxlength')).toBe("15");

//   await expect(name).toBeDisabled();


   await expect(name).toHaveAttribute('required');

   await  name.fill('priya');

   console.log(await name.inputValue());
   
   expect(await name.inputValue()).toBe('priya');

})