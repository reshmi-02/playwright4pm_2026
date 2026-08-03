import {expect, Locator, test} from '@playwright/test';

test('static web table',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //count no of rows 
    let tablebody:Locator= page.locator('table[name="BookTable"] tbody ');

    let tablerows :Locator=  tablebody.locator('tr'); //tr,tr,tr,tr,tr,tr,tr
    expect(await tablerows.count()).toBe(7);

    //count the no of header 
    let tablehead :Locator = tablerows.locator('th');  //4
    expect(await tablehead.count()).toBe(4);


    //print all the data in the 3rd row 

    let thirdrow :Locator = tablerows.nth(2).locator('td');
    console.log(await thirdrow.allInnerTexts());
    
    //get all rows data
    let alltablerow :Locator[] = await tablerows.all(); 

    console.log(await alltablerow[0].locator('th').allInnerTexts());
    

    for(let row of alltablerow.slice(1)){
        console.log(await row.locator('td').allInnerTexts());
        
    }


    //print the book name where author name is mukesh
    for(let row of alltablerow.slice(1)){

      let bookname :string =await  row.locator('td').nth(0).innerText();
      let authorname : string = await row.locator('td').nth(1).innerText();

      if(authorname=='Mukesh'){
         console.log(`${bookname} is written by ${authorname}` );
      }
    }

    //total price of all books 
    let total = 0;
    for(let row of alltablerow.slice(1)){
       let price :string=await row.locator('td').nth(3).innerText();
        total=total+parseInt(price);
    }

    console.log(total);
    

})