const{test, expect, chromium} = require ('@playwright/test')

   /* test('Test1', async ({page}) => {

     console.log('This is Test 1')
    })

   test.only('Test2', async ({page}) => {
    
    console.log('This is Test 2')
   })*/

   /* test('Test3', async ({page, browserName}) => {

     console.log('This is Test 3')
      if(browserName=='Chromium')
    {
        test.skip()
    } 

}) */

    //Fixme
   /* test('Test4', async ({page}) => {
          test.fixme()
          console.log("This is test 4")

    }) */
      //Fail
 /*test('Test5', async ({page}) => {

    test.fail()
    console.log('This is test5')
    expect(1).toBe(2)

}) */

/* test('Test6', async ({page,browserName}) => {
   
    console.log('This is test6')

    if(browserName=='IE')
   {
      test.fail()
   }
}) */

//Slow

test('Test7', async ({page}) => {
    
     test.slow()
     //test.setTimeout(5000)
     await page.goto('https://demoblaze.com/index.html')    
     console.log('This is test 7')
     
})




