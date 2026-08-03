import {expect, test} from '@playwright/test';


test('upload single file',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

  await  page.locator('input#singleFileInput').setInputFiles('tests\\files\\css.txt');

  await page.locator("//button[text()='Upload Single File']").click();

   let msg = await page.locator("p#singleFileStatus").innerText();
   expect(msg).toContain('css.txt')

  await page.waitForTimeout(3000);

})


test.only('upload multiple file',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

  await  page.locator('input#multipleFilesInput').setInputFiles(['tests\\files\\css.txt','tests\\files\\junit.txt']);

  await page.locator("//button[text()='Upload Multiple Files']").click();

   let msg = await page.locator("p#multipleFilesStatus").innerText();
   expect(msg).toContain('css.txt')
    expect(msg).toContain('junit.txt')

  await page.waitForTimeout(3000);

})