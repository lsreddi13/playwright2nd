
import { test as base, expect, Page } from '@playwright/test';
type MyFixtures = {
    orangeHRMPage: Page;
};
export const test = base.extend<MyFixtures>({

    orangeHRMPage: async ({ page }, use) => {

        // Setup
        await page.goto(
            'https://opensource-demo.orangehrmlive.com/'
        );

        // Provide page to test
        await use(page);

        // Teardown
        console.log('OrangeHRM test completed');

    }

});

export { expect };
