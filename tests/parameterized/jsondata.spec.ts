import {test,expect} from '@playwright/test';
import fs from 'fs';


let filepath = 'testdata/logindata.json';

let file = fs.readFileSync(filepath,'utf-8') //string 

let datas = JSON.parse(file); //[{},{},{},{}]


// let data = {
// 	"email":"priya_123@gmail.com",
// 	"password":"priya123",
// 	"validity":"valid"

// }

// let {email,pass,validity} = data;


for(let {email,pass,validity} of datas){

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