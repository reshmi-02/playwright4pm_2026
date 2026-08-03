import {Locator, test} from '@playwright/test'

test('date picker' , async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

   let input  :Locator=  page.locator('input#datepicker');

//    await input.fill('07/03/2026');

    await input.click();

    let date :String = '25',month:string='September',year:string='2027';

    while(true){

        let mon =await page.locator('span.ui-datepicker-month').innerText();
        let yr = await page.locator('span.ui-datepicker-year').innerText();

        if(mon==month && year==yr){
            break;
        }
        else{

            let months = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'
            ]

            let date = new Date(); //sep
            let currentMonth = date.getMonth();
            
            date.setMonth(months.indexOf(month))
            let expectedMonth = date.getMonth();
            
            //curretn date >expected date -next 
            //current date <expected date -previous
          
            if(expectedMonth>currentMonth && Number(year)>2026){
              await   page.locator("//span[text()='Next']").click()
            }
            else{
                await page.locator("//span[text()='Prev']").click();
            }

        }
    }


    let dates:Locator[]  = await page.locator('table.ui-datepicker-calendar tbody a').all()

    for(let e of dates){
       if(await  e.innerText()==date){
            await e.click();
            break;
       }
    }


   await page.waitForTimeout(3000);

})