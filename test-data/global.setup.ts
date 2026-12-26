import { TESTDATA } from "./testData";
import {test, expect} from "./fixture/pageObjeectFixture"

test('authenticUser', async({page, loginpage})=>{
     await loginpage.openApplication();
     await loginpage.dologin();
     expect (await page).toHaveURL(TESTDATA.url.inventory);

     await page.context().storageState({path: 'auth.user.json'});

})