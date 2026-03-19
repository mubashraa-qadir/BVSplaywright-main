import {expect, test} from "@playwright/test";
import { Login } from "../Pages/Signin";
 
 test("Testing Login Page", async ({ page }) => {
   await page.goto('http://bayviewshores.com');
  const login = new Login(page); 
  //await login.navigate();
 
   await login.signIn("Badars103+6@gmail.com", "Test@1122");
   await expect(page).toHaveURL('http://bayviewshores.com/home');
   await expect(page.getByText('Recently Introduced')).toBeVisible();
   await login.Homepage();
   await expect(page.getByText('Feature')).toBeVisible();
   await login.MarkAsFav();
  // await expect(login.Getmarkasfavbutton()).toHaveCSS('background-color','#22d5d5');
  

 });
