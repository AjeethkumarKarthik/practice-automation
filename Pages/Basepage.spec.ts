import {Page} from '@playwright/test'

export class Basepage{

    public page:Page;

    constructor(page: Page){
        this.page=page;
    }
    async launch(url :string){
        await this.page.goto(url)
    }

}