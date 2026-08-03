import {Locator, Page} from '@playwright/test';


export class LoginPage{
//private and readonly variables 

private readonly page:Page;
private readonly loginLink:Locator;
private readonly usernameInput:Locator;
private readonly passwordInput :Locator;
private readonly loginButton:Locator;

//constructor 
constructor(page:Page){
    this.page=page;
    this.loginLink=page.locator('a#login2');
    this.usernameInput=page.locator('input#loginusername');
    this.passwordInput=page.locator('input#loginpassword');
    this.loginButton=page.locator('button[onclick="logIn()"]')
}

//actions 

    async getLoginLink():Promise<Locator>{
        return this.loginLink;
    }

    async clickLoginLink():Promise<void>{

        await this.loginLink.click();
    }


      async getUsernameInput():Promise<Locator>{
        return this.usernameInput;
    }

    async setUsernameInput(usernmae:string):Promise<void>{
       await  this.usernameInput.fill(usernmae);
    }


    
      async getPasswordInput():Promise<Locator>{
        return this.passwordInput;
    }

    async setPasswordInput(password:string):Promise<void>{
        await this.passwordInput.fill(password);
    }

     async getLoginButton():Promise<Locator>{
        return this.loginButton;
    }

    async clickLoginButton():Promise<void>{

        await this.loginButton.click();
    }


    async performLogin(username:string,password:string){
        await this.loginLink.click();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}