import {expect, test} from '@playwright/test';

test.describe.configure({
    mode: 'parallel'
});



test.beforeEach('test url',async({page})=>{
    await page.goto('https://www.google.com/?zx=1784631336653');
})


test('title verification',async({page})=>{

    expect(await page.title()).toBe('Google');

})


test(' url verification',async({page})=>{

    expect(page.url()).toContain('google')
})


test('gmail link verification',async({page})=>{

  await  page.locator("//a[text()='Gmail']").click();

  let url = page.url();

  expect(url).toContain('mail');

})


// 3 test :worker =2 

// 1worker  - 1 test , 2worker -2 test
// 1 worker - 3 test , 