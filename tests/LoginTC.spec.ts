import {test, expect} from '@playwright/test'

test('Login TC', async({page})=>{

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await expect(page).toHaveTitle('Test Login | Practice Test Automation');

    await page.getByLabel('username').fill('student');
    await page.getByLabel('password').fill('Password123');

    await page.getByRole('button', {name: 'Submit'}).click();

    await expect(page).toHaveTitle('aLogged In Successfully | Practice Test Automation');
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');

    await page.getByText('Log out').click();



})