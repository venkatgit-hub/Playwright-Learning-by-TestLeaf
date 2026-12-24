import{test,expect} from "@playwright/test";

test.use({

    storageState:"utils/authsf/user.json"
})

test('File Upload', async({page})=>{

  await page.goto('https://orgfarm-31654ef686-dev-ed.develop.lightning.force.com/lightning/page/home');
   await page.getByRole('button', { name: 'App Launcher' }).click();
   await page.getByRole('button', { name: 'View All Applications' }).click();
   await page.getByRole('combobox', { name: 'Search apps or items...' }).fill('Accounts');
   await page.getByRole('link', { name: 'Accounts' }).click();
   await page.getByRole('button', { name: 'New' }).click();
   await page.getByRole('textbox', { name: 'Account Name' }).fill('shandra');
   await page.getByRole('combobox', { name: 'Rating' }).click();
   await page.getByRole('dialog', { name: 'New Account' }).click();
   await page.getByRole('combobox', { name: 'Type' }).click();
   await page.getByText('Prospect').click();
   await page.getByRole('combobox', { name: 'Industry' }).click();
   await page.getByText('Banking').click();
   await page.getByRole('combobox', { name: 'Ownership' }).click();
   await page.getByText('Public').click();
   await page.getByRole('button', { name: 'Save', exact: true }).click();
   await expect(page.locator('lightning-formatted-text').filter({ hasText: 'shandra' })).toBeVisible();
   await page.locator('//a/slot/span[text()="shandra"]').click();

   //register event listener and store in reference
     let filepromise=page.waitForEvent('filechooser')
     //locator 
     await page.getByRole('button',{name:'Upload Files'}).click();
     await page.locator('//label/span[text()="Upload Files"]').click();
     //resolve promise reference
     let fileUpload= await filepromise;
     await fileUpload.setFiles('utils/Resume.pdf')
     await page.waitForTimeout(2000);

    await page.close();
    
})