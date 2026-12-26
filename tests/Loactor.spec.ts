import{test, expect} from '@playwright/test'

test('Validate Locators' , async ({page})=>{

    await page.goto('https://practicetestautomation.com/practice-test-login/');
    //await page.getByRole('button', {name: 'Submit'}).click();
    //await page.getByRole('link', {name: 'HOME'}).click();
    //await page.getByText('HOME').click();
    //await page.getByPlaceholder('Username').fill('Adwait');


    await page.getByLabel('username').fill('Adwait');
        await page.waitForTimeout(3000);

})