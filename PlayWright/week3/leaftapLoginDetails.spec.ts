import{test} from "@playwright/test"

test('leaftapEditLead',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');
    await page.getByRole('button',{name:'Login'}).click();

    await page.context().storageState({path:'utils/authLeaftaps/user.json'});
})