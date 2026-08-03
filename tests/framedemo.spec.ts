import { test, Frame } from '@playwright/test';

test('frame', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Frames.html');

    let frames: Frame[] = page.frames();
    console.log(frames.length);

    //Handle Frame by URL
    //    let singleFrame =  page.frame({url:'https://demo.automationtesting.in/SingleFrame.html'})
    //    await singleFrame?.locator('input[type="text"]').fill('playwright');


    //Handle Frame by Name atribute

    // let singleFrame = page.frame({ name: 'SingleFrame' });
    // await singleFrame?.locator('input[type="text"]').fill('playwright');


    //handle frame by locators 
    let singleFrame = page.frameLocator('iframe[id="singleframe"]')
    await singleFrame?.locator('input[type="text"]').fill('playwright');

    await page.locator('a[href="#Multiple"]').click();

    let nestedframe1= page.frame({url:'https://demo.automationtesting.in/MultipleFrames.html'})
    let nestedframe2= nestedframe1?.frameLocator('iframe[src="SingleFrame.html"]');
    await nestedframe2?.locator('input[type="text"]').fill('playwright');

    await page.waitForTimeout(2000);

})