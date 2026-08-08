import { test, expect } from '@playwright/test';

test("Git Pull Practice", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log("My Name Is Liku Choudhury")
    console.log("I m a sofware Engineer")
})