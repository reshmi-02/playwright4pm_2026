import {test} from '@playwright/test'

test('scrolling',async({page})=>{
    await page.goto('https://en.wikipedia.org/wiki/India');

    // await page.mouse.wheel(0,3000);

    let india = page.locator('h3#Modern_India');
    await india.scrollIntoViewIfNeeded();

    await page.waitForTimeout(3000);

})