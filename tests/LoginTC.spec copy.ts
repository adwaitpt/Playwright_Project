import {test, expect} from '@playwright/test'
import loginData from '../test-data/loginData.json'

test('Login TC', async({page})=>{

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await expect(page).toHaveTitle('Test Login | Practice Test Automation');

    await page.getByLabel('username').fill(loginData.username);
    await page.getByLabel('password').fill(loginData.password);

})