import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');

    const allColumns = await page.locator('thead tr th');
    const ColumnCount = await allColumns.count();
    expect (ColumnCount).toBe(4);

})
