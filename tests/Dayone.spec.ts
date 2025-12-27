import {test ,expect} from'@playwright/test'

import{ LoginClass } from '../Pages/LoginClass.spec'
import details  from '../testdata/details.json'



test( 'Run',async ({page})=>{

    const login  = new LoginClass(page);

    await login.launch()
    await login.datafill(
        details.ajeeth.a,
        details.ajeeth.b,
        details.ajeeth.c,
        details.ajeeth.d,
    )

})


