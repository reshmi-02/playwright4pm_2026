import {expect, Locator, test} from '@playwright/test'

test('dynamic webtable' , async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

   let talbeRows :Locator[] =await  page.locator('table#taskTable tbody tr').all();

   expect(talbeRows.length).toBe(4);

   let cpuvlaue ;

   //get the cpu value of chrome 
   for(let row of talbeRows){

     let name :string|null = await row.locator('td').nth(0).innerText();
    if(name=='Chrome'){
      let value =await  row.locator('td:has-text("%")').innerText();
        cpuvlaue=value;
        break;
    }
   }

   console.log(cpuvlaue);
   
   let result = await page.locator('strong.chrome-cpu').innerText();
   let boo=false;
   if(result==cpuvlaue){
      boo=true;
   }
   else{
    boo=false;
   }

   expect(boo).toBeTruthy();
})