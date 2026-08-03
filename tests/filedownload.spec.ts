import {test,expect} from '@playwright/test';

import fs from 'fs';

test('download txt file',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');

    await page.locator('textarea#inputText').fill('welcome');

    await page.locator('button#generateTxt').click();

    // await page.waitForEvent('download');

    // await page.locator('a#txtDownloadLink').click();

  let [download] = await Promise.all([page.waitForEvent('download'),page.locator('a#txtDownloadLink').click()])

  let date =  new Date();
  let path = `tests\\download\\welcome${date.getMilliseconds()}.txt`;


  await download.saveAs(path);

   let exist = fs.existsSync(path);

   expect(exist).toBeTruthy();

   if(exist){
    fs.unlinkSync(path);
   }

})


test.only('download pdf file',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');

    await page.locator('textarea#inputText').fill('welcome');

    await page.locator('button#generatePdf').click();

    // await page.waitForEvent('download');

    // await page.locator('a#txtDownloadLink').click();

  let [download] = await Promise.all([page.waitForEvent('download'),page.locator('a#pdfDownloadLink').click()])

  let date =  new Date();
  let path = `tests\\download\\welcome${date.getMilliseconds()}.pdf`;


  await download.saveAs(path);

   let exist = fs.existsSync(path);

   expect(exist).toBeTruthy();

   if(exist){
    fs.unlinkSync(path);
   }

})