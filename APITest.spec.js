const {test, expect} = require ('@playwright/test')
const { request } = require('http')

var userid;

//Get Request
test('Get users', async ({request}) => {

   const response = await request.get('https://reqres.in/api/users?page=2')
   console.log(await response.json())
   await expect(response.status()).toBe(200)
})

//Post Request
test('Create user1', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
    data: {
      name: 'Mayur',
      job: 'Manager'
    },
    headers: {

      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  });

  console.log(await response.json());
  await expect(response.status()).toBe(201)

  var res = await response.json()
  userid = res.id
})

//Post 2
test('Create user', async ({ request }) => {
  const response = await request.post('https://api.restful-api.dev/objects', {
     
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   }
})
   
  console.log(await response.json());
  await expect(response.status()).toBe(200)

  var res = await response.json()
  userid = res.id
})

//Put Request
test.only('Update user', async ({request}) => {

    const response = await request.put('https://api.restful-api.dev/objects/'+userid, {
     
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   },
   headers:{"Accept": "application/json"}
})
   
  console.log(await response.json());
  await expect(response.status()).toBe(200)

})

//Delete Request
test('Delete user', async ({request}) => {
const response = await request.delete('https://api.restful-api.dev/objects/'+userid)

    
})