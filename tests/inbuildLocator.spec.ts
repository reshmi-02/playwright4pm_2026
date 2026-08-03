import {expect, Locator, test} from '@playwright/test';

// test.use({testIdAttribute:'data-test'})

test('get element by alt attribute',async({page})=>{

    await page.goto('https://www.nopcommerce.com/en?srsltid=AfmBOopGzOLHylMDgZBKZYCToZV8xJBSfRix-GrYKjrR0rwzDm00qV9W')


    let image :Locator = page.getByAltText('nopCommerce'); //img 

    await expect(image).toBeVisible();


})



test('get element by visible text', async ({page})=>{

    await page.goto('https://www.nopcommerce.com/en?srsltid=AfmBOopGzOLHylMDgZBKZYCToZV8xJBSfRix-GrYKjrR0rwzDm00qV9W');

    let text =page.getByText('Free and open-source eCommerce platform');
    await expect(text).toBeVisible();
})


test('get element by role ',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

   let button :Locator =  page.getByRole('button',{name:'Primary Action'});

   await expect(button).toBeVisible();
   await expect(button).toBeEnabled();

   await button.click();

})


test('get element by label',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

   let input = page.getByLabel('Email Address:');
    await input.fill('playwright');
})


test('get element  by placeholder' , async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

   let input =  page.getByPlaceholder('Enter your full name');
  await  input.fill('playwright')

})

test('get element  by title' , async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

    await page.getByTitle('Home page link').click();

})

test('get element  by testid' , async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

   let element =   page.getByTestId('profile-name');

   await expect(element).toBeVisible();

})

