import {expect, Locator, test} from '@playwright/test';

test('radio buttton',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    let female :Locator= page.locator('#female'); 

    let result1 = await  female.isChecked(); //false

    expect(result1).toBe(false);

    await  female.check(); //select-true

   expect(await female.isChecked()).toBe(true);

})