import {test} from '@playwright/test';

test('trace test',async({page,context})=>{

    await context.tracing.start({
        screenshots:true,
        snapshots:true
    })


    await page.goto('https://www.demoblaze.com/index.html')

    await context.tracing.stop({
        path:'trace.zip'
    })


})