import{test,expect} from "@playwright/test";

test('practice multiple window handling',async({page,context})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox',{name:'Username'}).fill('Demosalesmanager');
    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByText('CRM/SFA',{exact:true}).click();
    await page.getByText('Leads',{exact:true}).click();
    await page.getByRole('link',{name:'Merge Leads'}).click();
//new window event listen and click action 
let [firstPage] = await Promise.all([context.waitForEvent('page'),page.getByRole('img',{name:'Lookup'}).first().click()]);
await firstPage.getByRole('link',{name:'10128'}).click()

let [secPage]=await Promise.all([context.waitForEvent('page'),page.getByRole('img',{name:'Lookup'}).last().click()])
await secPage.getByRole('link',{name:'10129'}).click()
//alert event listen 

page.on('dialog',async(alert)=>{
console.log(alert.message());
console.log(alert.type());
await alert.accept();
})
await  page.getByRole('link',{name:'Merge',exact:true}).click();

})