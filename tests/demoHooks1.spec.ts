import { test, expect } from '@playwright/test';

test.describe('navigation', () => {
    test.beforeAll(async()=>
    {
        console.log("before all")
    })
    test.afterAll(async()=>{
        console.log("after all")
    })
    test.afterEach(async({},testInfo)=>{
        console.log("afterEach after each")
        console.log("afterEach Completed: " + testInfo.title);
    console.log("Status: " + testInfo.status);
    })
  test.beforeEach(async ({ page }, testInfo) => {
    console.log("beforeEach stated: " + testInfo.title);
    console.log("beforeEach Status: " + testInfo.status);
    // Go to the starting url before each test.
    await page.goto('https://playwright.dev/');
    console.log("before each")
  });

  test.afterEach(async ({page})=>{
    
  })

  test('create user', async ({ page }) => {
    // Assertions use the expect API.
    await expect(page).toHaveURL('https://playwright.dev/');
    console.log("create user")
  });

  test('edit user', async ({ page }) => {
    // Assertions use the expect API.
    await expect(page).toHaveURL('https://playwright.dev/');
    console.log("edit user")
  });

  test('Delete user', async ({ page }) => {
    // Assertions use the expect API.
    console.log("delete user")
    await expect(page).toHaveURL('https://playwright.dev/');
  });
});

//create user enabled user - user1


//edit user -disable

//delete user

//create user enabled user -user1 - pre test

//edit user - change the employee

//delete user - post test

//create user enabled user - user3

//edit user - change the password

//create user enabled user user4 

//edit user - change the role


//delete user

