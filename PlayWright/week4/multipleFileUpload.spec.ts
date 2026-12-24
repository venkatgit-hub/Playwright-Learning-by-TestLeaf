
import {test,expect} from '@playwright/test';
import path from 'path';

test('multiple file upload',async({page})=>{

    await page.goto('https://www.leafground.com/file.xhtml');
    await page.locator('input[type="file"][multiple="multiple"]')
    .setInputFiles([path.join(__dirname,'../../../../utils/servicenoworder.png'),
        path.join(__dirname,'../../../../utils/copy.png')])
    await expect(page.locator('div[class="ui-fileupload-filename"]'))
    .toContainText(['servicenoworder.png','copy.png'])
      await page.close();
})