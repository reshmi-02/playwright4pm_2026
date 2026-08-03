import {test,expect} from '@playwright/test'

test('google page title verification',async({page})=>{

    await page.goto('https://www.google.com/');

    let title = await page.title();

    expect(title).toBe('Google');

})


test('google page url verification',async({page})=>{

    await page.goto('https://www.google.com/');

    let url = page.url();
    expect(url).toContain('google');
    

})