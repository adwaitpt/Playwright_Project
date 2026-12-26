import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/generate-file-to-download-demo/');
    await page.locator("#textbox").pressSequentially("Test Content testing playwright");

//   const generateBtn = page.getByRole('button', { name: 'Generate File' });
//   await expect(generateBtn).toBeEnabled();
//   await generateBtn.click();


    await page.getByRole('button', { name: 'Generate File' }).click();

    const downloadPromise = await page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download' }).click();

    const newdownload = await downloadPromise;
    const fileName = newdownload.suggestedFilename();
    console.log("File Name "+fileName);

    const filePath = `downloads/${fileName}`;
    await newdownload.saveAs(filePath);

})