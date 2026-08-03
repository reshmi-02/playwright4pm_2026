import {test} from '@playwright/test';

test('google page test',async({page})=>{
    console.log('It is a google test');

  await page.goto('https://www.google.com/');

})

test('facebook page test', async({page})=>{
    console.log('It is a facebook test');
    
    await page.goto('https://www.facebook.com/');
})