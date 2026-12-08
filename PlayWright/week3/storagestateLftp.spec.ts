
import{test} from "@playwright/test";

test.use({
    storageState:"utils/authLeaftaps/user.json"
})

test('leaftapEditLead',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/login;jsessionid=56E305703C17CC4B9D96D22FBF31F316.jvm1');
    await page.getByText('CRM/SFA',{exact:true}).click();
    await page.getByText('Leads',{exact:true}).click();
    await page.getByRole('link',{name:'Create Lead'}).click();
    await page.locator('(//input[@name="companyName"])[2]').fill('Testleaf');
    await page.locator('(//input[@name="firstName"])[3]').fill('jacob');
    await page.locator('(//input[@name="lastName"])[3]').fill('bethal');
    await page.locator('//input[@type="submit"]').click();
    await page.getByRole('link',{name:'Edit'}).click();
    await page.locator('(//input[@name="companyName"])[2]').fill('Vudall');
})