import { Locator, Page, expect } from "@playwright/test";
 
 export class Login {
    /* Locators for Sign In page*/
   private emailField:  Locator;
   private passwordField:  Locator;
   private signInButton:  Locator;
   private page: Page;

     /* Locators for Home page*/
  private viewproprtydetail: Locator;

  //Mark as favourite
  private MarkAsFavbutton : Locator;


   constructor(page:Page) {
     this.emailField = page.locator("xpath=//input[@name='username']");
     this.passwordField = page.locator("xpath=//input[@name='password']");
     this.signInButton = page.locator("xpath=//button[@type='submit']");
     this.viewproprtydetail = page.locator("xpath=(//button[contains(@class, 'view-btn')])[1]");
     this.MarkAsFavbutton = page.locator("xpath = //button[contains(@class, 'mark-as-favourite-button')]")
   }

  
  async signIn(email, password) {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.signInButton.click();
 
 }
async Homepage(){

    await this.viewproprtydetail.click();

}

async MarkAsFav(){
  await this.MarkAsFavbutton.click();
}
async Getmarkasfavbutton(){
  return this.MarkAsFavbutton;

}


}