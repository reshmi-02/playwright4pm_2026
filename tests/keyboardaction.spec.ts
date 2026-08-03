import {test} from '@playwright/test';

test('keyboard actions',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    let input = page.locator('input#name');

    //focus 
    await input.click();

    //value 
    await input.fill('welcome');

    //ctrl+a
    await page.keyboard.down('Control')
    await page.keyboard.press('A');
    await page.keyboard.up('Control');

    //ctrl+c
   await page.keyboard.down('Control')
    await page.keyboard.press('C');
    await page.keyboard.up('Control');

    //tab 
    await page.keyboard.press('Tab');

    //ctrl+v
       await page.keyboard.down('Control')
    await page.keyboard.press('V');
    await page.keyboard.up('Control');
})