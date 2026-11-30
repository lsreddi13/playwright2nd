import{test, expect, chromium, Browser, Page} from "@playwright/test"
let browser: Browser;
let page: Page;


test.describe('verify labels ', async()=>{

    test.beforeAll(async()=>{
     browser = await chromium.launch({ headless: false });

    const context = await browser.newContext();

    page = await context.newPage();

    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );

    await page.getByPlaceholder("Username").fill("Admin");

    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole('button', { name: "Login" }).click();

    await expect(page).toHaveURL(/dashboard/);


    })


    

test('verify admin label', async({})=>{

    const adminText = await page.getByText("Admin", {exact: true});
    await expect(adminText).toBeVisible();

})

test('verify PIM label', async({})=>{
    const pimText = await page.getByText("PIM", {exact: true});
    await expect(pimText).toBeVisible();

})


test('verify Leave label', async({})=>{

    const leaveText = await page.getByText("Leave", {exact: true});
   await expect(leaveText).toBeVisible();

})
})
