import{test,expect} from "@playwright/test"

test('leaftapEditLead',async({page})=>{
    await page.goto('https://leafground.com/input.xhtml');
   await expect(page.getByPlaceholder('Disabled')).toBeDisabled();
   await expect( page.getByRole('textbox',{name:'Username'})).toBeEditable();
    await  page.getByRole('textbox',{name:'Username'}).fill('Abhishek')
    await  expect.soft( page.getByRole('textbox',{name:'About Yourself'})).toBeDisabled();
    await page.locator('input[id="j_idt88:j_idt95"]').fill('random');
    console.log("Assertion done!");
})