import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/');


    page.on('dialog', async dialog => {

        console.log(await dialog.message());
        //await dialog.accept();
        //await dialog.dismiss();
        await dialog.accept("Adwait");

    })

    await page.getByText('Click me').nth(2).click();
})