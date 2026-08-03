import {expect, test} from '@playwright/test';


// test.only('test only',async()=>{
//     console.log('it is  a test only annotation');
    
// })


test.skip('test skip',async()=>{
    console.log('it is  a test skip annotation');
    
})



test.fail('test fail',async()=>{
    console.log('it is  a test fail annotation');
    expect(10).toBe(1);
    
})



test.fixme('test fixme',async()=>{
    console.log('it is  a test fixme annotation');
    
})


test('test slow',async()=>{
    test.slow();
    console.log('It is a test slow annotation');
})