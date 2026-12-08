import{test} from "@playwright/test"

test('Dropdown Types',async({page})=>{
    await page.goto('https://www.telerik.com/contact');
    //Select the first dropdown option, General Inquiries, using Value.
    await page.getByRole('combobox',{name:'What can we help you with? *'}).selectOption({value:'General Inquiries'});
   //Select the first dropdown option, General Inquiries, using label.
    await page.getByLabel('Product Interest').selectOption({label:'DevCraft'});
    //Select the first dropdown option, General Inquiries, using index.
    await page.getByRole('combobox',{name:'Country/Territory *'}).selectOption({index:1});
})