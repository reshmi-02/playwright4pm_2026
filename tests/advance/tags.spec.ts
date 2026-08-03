import {expect, test} from '@playwright/test';


test.beforeEach('test url',async({page})=>{
    await page.goto('https://www.google.com/?zx=1784631336653');
})


test('title verification',{tag:['@smoke','@sanity']},async({page})=>{

    expect(await page.title()).toBe('Google');

})


test(' url verification',{tag:'@sanity'},async({page})=>{

    expect(page.url()).toContain('google')
})


test('gmail link verification',{tag:'@regression'},async({page})=>{

  await  page.locator("//a[text()='Gmail']").click();

  let url = page.url();

  expect(url).toContain('mail');

})

