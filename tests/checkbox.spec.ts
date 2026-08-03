import {expect, Locator, test} from '@playwright/test';

test('checkbox ', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //click single checkbox

    // let monday :Locator = page.locator('#monday');
    // await expect(monday).not.toBeChecked();
    // await monday.check();
    // await expect(monday).toBeChecked();


    //select all the checkbox 

    // let days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

    // let checkboxes :Locator[] = days.map((e)=>{

    //    return  page.getByLabel(e)

    // })


    let checkboxes :Locator[] =await page.locator("input[id*='day']").all()
     console.log(checkboxes.length);
     expect(checkboxes.length).toBe(7);


     for(let checkbox of checkboxes){

        await checkbox.check();

        await expect(checkbox).toBeChecked();

     }

     //uncheck all the element 

    //  for(let checkbox of checkboxes){
    //     await checkbox.uncheck();

    //     await expect(checkbox).not.toBeChecked();
    //  }


   // uncheck last 3 element 
   
    for(let checkbox of checkboxes.slice(-3)){
           await checkbox.uncheck();
           await expect(checkbox).not.toBeChecked();
    }


//     for(let checkbox of checkboxes){

//        let value:string|null = await checkbox.getAttribute('id');

//        if(value=='wednesday'){
//           await  checkbox.check();
//           await expect(checkbox).toBeChecked();
//           break;
//        }

//     }


    for(let checkbox of checkboxes){

        if( await checkbox.isChecked()){ //true
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        }
        else{
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }

    }

        await page.waitForTimeout(3000);

     
})


