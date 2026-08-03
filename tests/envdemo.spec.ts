import {test} from '@playwright/test'

import {ENV} from '../utility/envutil';

test('env demo',async({page})=>{

    await page.goto(ENV.baseurl);

})