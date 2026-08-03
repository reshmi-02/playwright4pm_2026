import {test} from '@playwright/test';
import {LoginPage} from  '../pages/loginPom'

test('blaze test',async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');

    let loginPage = new LoginPage(page);

    //approach 1
//    await loginPage.performLogin('reshmi123','reshmihashini');

    //approach2 
//    await (await loginPage.getLoginLink()).click();
//    await (await loginPage.getUsernameInput()).fill('reshmi123');
//    await (await loginPage.getPasswordInput()).fill('reshmihashini');
//    await (await loginPage.getLoginButton()).click();

//approach 3 
await loginPage.clickLoginLink();
await loginPage.setUsernameInput('reshmi123');
await loginPage.setPasswordInput('reshmihashini');
await loginPage.clickLoginButton();


})