import {test} from '@playwright/test';
import options from '../../../../data/leaftapOptions.json';
test('Data Parameterization for Leaftaps',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox',{name:'Username'}).fill(options.Username);
    await page.getByRole('textbox',{name:'Password'}).fill(options.Password);
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByText('CRM/SFA',{exact:true}).click();
    await page.getByText('Leads',{exact:true}).click();
    await page.getByRole('link',{name:'Create Lead'}).click();
    await page.locator('#createLeadForm_companyName').fill(options.CompanyName);
    await page.locator('#createLeadForm_firstName').fill(options.firstname);
    await page.locator('#createLeadForm_lastName').fill(options.secondname);
    await page.locator('#createLeadForm_dataSourceId').selectOption({label:options.Source['Direct Mail']});//usesd[] becouse it has space
    await page.locator('#createLeadForm_marketingCampaignId').selectOption({value:options['Marketing Campaign'].DEMO_MKTG_CAMP});
    let markLen=Object.keys(options['Marketing Campaign']);
console.log(markLen.length)
 for(let i=0;i<markLen.length;i++){
    console.log(markLen[i]);
 }
    await page.locator('#createLeadForm_industryEnumId').selectOption({index:options.industryOptions.IND_GEN_SERVICES});
    await page.locator('#createLeadForm_currencyUomId').selectOption({value:options.Currency.INR});
    await page.locator('#createLeadForm_generalCountryGeoId').selectOption({value:options.Country.IND});
    await page.locator('#createLeadForm_generalStateProvinceGeoId').selectOption({value:options.IndianStates.AP});
    await page.getByRole('button',{name:'Create Lead'}).click();
    await page.close();


})
