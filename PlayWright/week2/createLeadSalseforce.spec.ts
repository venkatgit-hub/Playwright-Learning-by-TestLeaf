
import{test, expect} from "@playwright/test";

test('Create salseforce lead', async ({page})=>{
   await page.goto('https://login.salesforce.com/');
   await page.getByLabel('Email', {exact:true}).fill('robin5111998@gmail.com');
   await page.getByRole('button',{name:'Continue'}).click();
   await page.locator('//input[@name="password"]').fill('ABHIshek123@');
   await page.getByRole('button',{name:'Log in'}).click();
   await page.getByRole('button',{name:'App Launcher'}).click();
   await page.getByRole('button',{name:'View All Applications'}).click();
   await page.getByRole('link',{name:'Sales',exact:true}).click();
   await page.getByRole('link',{name:'Leads'}).click();
   await page.getByRole('button',{name:'New'}).click();
   await page.getByLabel('Salutation',{exact:true}).click();
   await page.getByRole('option',{name:'Mr'}).click();
   await page.getByLabel('Last Name',{exact:true}).fill('Jack');
   await page.getByLabel('Company',{exact:true}).fill('jackfrute Bussiness');
   await page.getByRole('button',{name:'Save'}).click();
   await expect(page.getByRole('heading',{name:'Lead Mr Jack'})).toBeVisible();
})

