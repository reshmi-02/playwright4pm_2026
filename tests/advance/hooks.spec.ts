import {test} from '@playwright/test';
//beforeall , beforeeach , aftereach ,afterall 

test.beforeAll('beforeall',async()=>{
    console.log('Before All');
    
})


test.afterAll('after all',async()=>{
    console.log('after all');
    
})

test.beforeEach('beforeeach',async()=>{
    console.log('before each');
})


test.afterEach('aftereach',async()=>{
    console.log('aftereach');
})



test('test01',async()=>{
    console.log('test01');
})


test('test02',async()=>{
    console.log('test02');
})