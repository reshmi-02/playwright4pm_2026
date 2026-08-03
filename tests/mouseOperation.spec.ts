import {expect, test} from '@playwright/test';

test('mouse operations',async({page})=>{

    //mouse hover 
    // await page.goto('https://testautomationpractice.blogspot.com/');

    // await  page.locator('button.dropbtn').hover();

    // let element = page.locator("//a[text()='Laptops']");
    // await element.hover();
    // await element.click();


    //right click 
    // await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

    // let element = page.locator("//span[text()='right click me']");
    // await element.click({button:'right'})

    //double click 
    // await page.goto('https://testautomationpractice.blogspot.com/');

    // let element =page.locator('button[ondblclick="myFunction1()"]')
    // await element.dblclick();

    // await expect(page.locator('input#field2')).toHaveValue('Hello World!');


    //drag and drop 
    //approach1 
    await page.goto('https://testautomationpractice.blogspot.com/');
    let drag = page.locator('div#draggable');
    let drop = page.locator('div#droppable');

    // await drag.hover();
    // await page.mouse.down();
    // await drop.hover();
    // await page.mouse.up();

    //approach 2
    await drag.dragTo(drop);

})