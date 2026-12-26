import { test, expect } from '@playwright/test'
import loginData from '../test-data/loginData.json'

for (const data of loginData) {
    test(`Login TC - ${data.name}`, async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login/')

        await expect(page).toHaveTitle('Test Login | Practice Test Automation')

        await page.getByLabel('username').fill(data.username)
        await page.getByLabel('password').fill(data.password)
        await page.getByRole('button', { name: 'Submit' }).click()

        if (data.shouldLogin) {
            await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
            await expect(page.getByText('Congratulations student. You successfully logged in!')).toBeVisible()
        } else {
            await expect(page.getByText('Your username is invalid!', { exact: true })
                .or(page.getByText('Your password is invalid!', { exact: true })))
                .toBeVisible()
        }
    })
}