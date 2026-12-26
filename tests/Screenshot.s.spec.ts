import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');


    await page.screenshot({path:'Viewport.png'});
    await page.screenshot({path: 'FullPage.png', fullPage: true});
    
    const ele = await page.locator('[class="chfw-header_demo_btn"]');
    await ele.screenshot({path: 'Element.png'});

})