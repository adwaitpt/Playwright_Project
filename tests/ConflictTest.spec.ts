import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

    await page.goto('https://jqueryui.com/autocomplete/');

    const myframe = await page.frameLocator('.demo-frame'); // use CSS locator only

    await myframe.locator('id=tags').fill('Adwait');

    await page.waitForTimeout(6000);

    await page.waitForTimeout(2000);

    console.log("Changes made by Tester 2");

})