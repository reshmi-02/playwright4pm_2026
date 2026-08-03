import {test} from '@playwright/test';

test('navigational cmds',async({page})=>{

    await page.goto('http://the-internet.herokuapp.com/');

    await  page.waitForLoadState();

    await page.locator('a[href="/broken_images"]').click();

    await page.waitForURL('**/broken_images');

    console.log('curren page :', page.url());
    
    await page.reload();

    console.log('reload page :', page.url());

    await page.goBack();

    console.log('previous page :', page.url());

    await page.goForward();

    console.log('next page :', page.url());

    await page.close();

})