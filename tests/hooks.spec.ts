import{test} from "@playwright/test"

test.beforeEach(async()=>{
    console.log("i am before each test method")
    console.log("I am creating new user")
})

test.afterEach(async()=>{
    console.log("i am after each test method")
    console.log("I am deleting new user")
})
test('edit user and cahgne the role', async({page})=>{
console.log("I am editing the  new user role")
})



test('edit user and cahgne the password', async({page})=>{
    console.log("I am  cahgning the password for  new user ")
})

test('edit user and cahgne the employee', async({page})=>{
    
     console.log("I am  cahgning the empoyee for  new user ")
    
})