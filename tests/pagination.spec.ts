import {expect, Locator, test} from '@playwright/test'

test('pagination',async({page})=>{

    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html')

    let tablerow :Locator[] = await page.locator('table[id="example"] tbody tr').all()

    //print the current page value 

    for(let row of tablerow){
           console.log(await row.innerText());
           
    }


    //print all the page table content
    console.log('****print all the page table content****');

    while(true){
         let tablerow :Locator[] = await page.locator('table[id="example"] tbody tr').all()
    
         for(let row of tablerow){
            console.log(await row.innerText());
            
         }

         let button = page.locator('button[aria-label="Next"]');
         let buttonvalue =await button.getAttribute('class');

         if(buttonvalue?.includes("disabled")){
            break;
         }

         await button.click();

         await page.waitForTimeout(2000);
    
        }

    
})


test('pagination entries',async({page})=>{
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html')

   let entries :Locator=  page.locator('select[aria-controls="example"]');

   await entries.selectOption({label:'25'})

   let tablerows =await page.locator('table#example tbody tr').all()

   expect(tablerows.length).toBe(25);
})


test.only('pagination search box',async({page})=>{
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html')

    await page.locator('input[type="search"]').fill('Garrett Winters');

   let tablerows :Locator[]=await page.locator('table#example tbody tr').all();

   let match =false;

  if(tablerows.length>0){

     for(let row of tablerows){
        
      let text =  await row.innerText();
        if(text?.includes('Garrett Winters')){
            match=true;
            break;
        }
        else{
            match=false;
        }
   }

  }
  

  expect(match).toBeTruthy();

   
})