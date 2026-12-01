
export class Homepage{


    constructor(page){

       this.page=page;
       this.lykmyacc=page.locator("//span[text()='My Account']")
       this.lyklogin=page.locator("//a[normalize-space()='Login']")

    }


    async clkmyacc(){

            await this.lykmyacc.click();
    }

    async clklogin(){

        await this.lyklogin.click();
    }
    





}