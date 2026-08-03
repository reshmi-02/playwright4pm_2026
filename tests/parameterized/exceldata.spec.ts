import {test,expect} from '@playwright/test';

import * as XLSX from 'xlsx';

let path = 'testdata/logindata.xlsx';
let workbook = XLSX.readFile(path);
let allsheetnames :string[] = workbook.SheetNames;
let sheetName = allsheetnames[0];

let sheet =  workbook.Sheets[sheetName];
let datas:any = XLSX.utils.sheet_to_json(sheet); //[{},{},{},{}]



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
