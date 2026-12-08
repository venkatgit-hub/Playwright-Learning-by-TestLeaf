
import{test} from "@playwright/test"

test('leaftapEditLead',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByText('CRM/SFA',{exact:true}).click();
    await page.getByText('Leads',{exact:true}).click();
    await page.getByRole('link',{name:'Create Lead'}).click();
    await page.locator('(//input[@name="companyName"])[2]').fill('Testleaf');
    await page.locator('(//input[@name="firstName"])[3]').fill('Raju');
    await page.locator('(//input[@name="lastName"])[3]').fill('bheem');
    await page.locator('//input[@type="submit"]').click();
    await page.getByRole('link',{name:'Edit'}).click();
    await page.locator('(//input[@name="companyName"])[2]').fill('Vudall');
})
