


export class loginpage{

    constructor(page){

       this.page=page;
       this.txtemail=page.getByPlaceholder('E-Mail Address')
       this.txtpsw=page.getByPlaceholder('Password')
       this.btnlogin=page.getByRole('button',{name : 'Login'})


    }


    async fillusername(username){
       await  this.txtemail.fill(username)
    }

    async fillpassword(psw){

      await   this.txtpsw.fill(psw)
    }

    async clklogin(){
        await this.btnlogin.click();
    }



}