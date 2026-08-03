import {expect, test} from '@playwright/test';

test('simple alert', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog',async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept();
    })

    await page.locator('button[id="alertBtn"]').click();

    await page.waitForTimeout(2000);
})



test('confirm alert', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog',async(dialog)=>{
        console.log(dialog.type());
        expect(dialog.type()).toBe('confirm')
        console.log(dialog.message());
        await dialog.accept();
    })

    await page.locator('button[id="confirmBtn"]').click();

    await page.waitForTimeout(2000);
})



test('prompt box', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog',async(dialog)=>{
        console.log(dialog.type());
        expect(dialog.type()).toBe('prompt')
        console.log(dialog.message());
        await dialog.accept('Reshmi');
    })

    await page.locator('button[id="promptBtn"]').click();

    let data =await page.locator("p[id='demo']").innerText();
    expect(data).toContain('Reshmi');

    await page.waitForTimeout(2000);
})