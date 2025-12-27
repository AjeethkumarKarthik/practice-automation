import{Page} from'@playwright/test'
 import { Basepage } from '../Pages/Basepage.spec'

 export class LoginClass extends Basepage{

    readonly Username;
    readonly Emailid;
    readonly Phonenumber;
    readonly Address;
    readonly Gender;


    constructor(page:Page){
        super(page);

         this.Username =page.locator('#name')
         this.Emailid =page.locator('#email')
         this.Phonenumber =page.locator('#phone')
         this.Address =page.locator('#textarea')
         this.Gender =page.locator('#male')

    }

    async launch(){
        await this.page.goto('https://testautomationpractice.blogspot.com/')
    
    }
    async datafill(a: string,b:string,c: string,d: string){

        await this.Username.fill(a)
        await this.Emailid.fill(b)
        await this.Phonenumber.fill(c)
        await this.Address.fill(d)
        await this.Gender.click()
    }
 }
 
