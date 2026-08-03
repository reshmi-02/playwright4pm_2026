import {test,expect} from '@playwright/test';

let datas :string[][] = [

    ['priya_123@gmail.com','priya123','valid'],
    ['invalidemail','invalidpassword','invalid'],
    ["anotherinvalidemail","anotherinvalidpass",'invalid'],
    ["","",'invalid']


]

let data= ['priya_123@gmail.com','priya123','valid']
// let [email,pass,validity]=data


for(let [email,pass,validity] of datas){

    test(`login test for ${email} and ${pass}`,async({page})=>{

        console.log(email,pass,validity);
          await page.goto('https://demowebshop.tricentis.com/');
          await page.locator('a.ico-login').click();
          await page.waitForTimeout(8000);
          let emailElement = page.locator('input#Email');
          await emailElement.click();
          await emailElement.fill(email);

          let password = page.locator('input#Password');
          await password.click();
          await password.fill(pass);

          await page.locator('input[value="Log in"]').click();

          if(validity=='valid'){
            await expect(page.locator('a.ico-logout')).toBeVisible();
            await page.locator('a.ico-logout').click();
          }
          else{
            let url = page.url();
            expect(url).toContain('login');
          }

    })

}