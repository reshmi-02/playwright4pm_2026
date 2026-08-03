import {expect, Locator, test} from '@playwright/test';

test('single dropdown', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

   let singleDropDown =   page.locator('select[id="country"]');

   //by visible text 
    // await singleDropDown.selectOption('Japan')

    //by value attribute 
    // await singleDropDown.selectOption({value:'germany'})

    //by label 
    // await singleDropDown.selectOption({label:'China'})

    //by index value 
    await singleDropDown.selectOption({index:2});


    console.log(await singleDropDown.inputValue());
    expect(await singleDropDown.inputValue()).toBe('uk');

    await page.waitForTimeout(3000);


    //get all options
   let options:Locator =  page.locator('select[id="country"] option') //10 option tag 
    let count =await options.count();
    expect(count).toBe(10);
   

    //print all the options 

    //  get single element text - textcontent () , innertText() 
    //  get all elements text - allTextContent(),allInnerText()

    let alloptiontext : string[] = await options.allTextContents()
    console.log(alloptiontext);


    let alltrimcontent : string[] =alloptiontext.map((e)=>{
       return e.trim();
    })
    console.log(alltrimcontent);


    let alloptions2 :Locator[] =await page.locator('select[id="country"] option').all();
    
    for(let option of alloptions2){
        console.log((await option.innerText()).trim());
    }

})