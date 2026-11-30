import { test, expect } from "@playwright/test"

test('e2e', async ({ page }) => {
 test.setTimeout(90000);

    // Your test code

    const empName = "Peter";
    const empDisplayName = "Peter Mac Anderson";
   const  newUserName = "testqa122";
   const newUpdatedUserName = "testupdated122"
   const pwd = "Test1234"

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").pressSequentially("Admin")
    await page.getByPlaceholder("Password").fill("admin123")
    await page.getByRole('button', { name: " Login " }).click();
    await page.getByText('Admin', { exact: true }).click();
    await page.getByRole('button', { name: 'Add' }).click();
    // await page.locator(".oxd-icon.bi-plus.oxd-button-icon").click();
    await page.locator(".oxd-select-text--after").first().click();
    await page.locator("//*[@class='oxd-select-dropdown --positon-bottom']/div/span[contains(text(), 'Admin')]").click();
    await page.locator('.oxd-select-text').nth(1).click();
    // Select Enabled
    await page.getByText('Enabled', { exact: true }).click();
    await page.getByPlaceholder("Type for hints...").fill(empName)
    await page.locator('.oxd-autocomplete-option')
        .filter({ hasText: empDisplayName})
        .click();
    // Enter Username
    await page.locator('.oxd-grid-item')
        .filter({ hasText: /^Username/ })
        .locator('input')
        .fill(newUserName);
    // Enter Password
    // Password
    await page.locator('.user-password-cell input[type="password"]')
        .fill(pwd);
    // Confirm Password
    await page.locator('.oxd-grid-item')
        .filter({ hasText: /^Confirm Password/ })
        .locator('input[type="password"]')
        .fill(pwd);

    await page.getByRole('button', { name: "Save" }).click();
    
await page.waitForURL('**/admin/viewSystemUsers');
await page.waitForLoadState('load');
    //check the user is exists in the table
// await page.waitForTimeout(5000);
   const newUSerLocator =  await page.getByText(newUserName,{exact:true});
   await expect(newUSerLocator).toBeVisible();
    console.log("userIsDisplayed: "+newUSerLocator);
    
   
await page.locator("//div[text()='"+newUserName+"']/../..//button/i[@class='oxd-icon bi-pencil-fill']").click();


  // Enter Username
   await page.locator('.oxd-grid-item')
        .filter({ hasText: /^Username/ })
        .locator('input').clear();
    await page.locator('.oxd-grid-item')
        .filter({ hasText: /^Username/ })
        .locator('input')
        .fill(newUpdatedUserName);


    await page.getByRole('button', { name: "Save" }).click();

await page.waitForURL('**/admin/viewSystemUsers');
await page.waitForLoadState('load');

     const newUpdatedUserLocator =  await page.getByText(newUpdatedUserName,{exact:true});
   expect(newUpdatedUserLocator).toBeVisible();
    console.log("newUpdatedUserNameIsDisplayed: "+newUpdatedUserLocator);
    


    await page.locator("//div[text()='"+newUpdatedUserName+"']/../..//button/i[@class='oxd-icon bi-trash']").click();

   await page.locator("//button/i[@class='oxd-icon bi-trash oxd-button-icon']").click();


 const newUpdatedUserNameIsDisplayed2 =  await page.getByText(newUpdatedUserName,{exact:true}).isVisible();
    console.log("newUpdatedUserNameIsDisplayed after deleted: "+newUpdatedUserNameIsDisplayed2);

})