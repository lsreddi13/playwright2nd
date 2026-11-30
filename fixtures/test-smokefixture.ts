
import { test as base, expect, Page } from '@playwright/test';

// Step 1: Define fixture type
type MyFixtures = {
    orangeHRMPage: Page;
};

// Step 2: Create custom fixture
export const test = base.extend<MyFixtures>({

    orangeHRMPage: async ({ page }, use) => {

        console.log("Opening OrangeHRM Application");

        // Setup
        await page.goto(
            'https://opensource-demo.orangehrmlive.com/'
        );

        // Provide page to test
        await use(page);

        // Teardown
        console.log("Test execution completed");

    }

});

export { expect };
