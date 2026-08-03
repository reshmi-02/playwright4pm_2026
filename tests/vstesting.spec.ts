import {expect, test} from '@playwright/test';

test('vs testing',async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
    // await page.goto('https://www.google.com/')

    //approach 1
    expect(await page.screenshot()).toMatchSnapshot('homepage.png');


    //approACH2 
    await expect(page).toHaveScreenshot('homepage.png');

})