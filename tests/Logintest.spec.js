// npx playwright test tests/Logintest.spec.js   --project=chromium --headed

import {test,expect} from "@playwright/test";
import { Homepage } from "../pages/Homepage";  
import { loginpage } from "../pages/Loginpage"; 


 const logger=require('../utils/logger.js')
    
test('Login Opencart',async ({page})=>{

  try{
  logger.info('***Test Execution Started***')

  logger.info('***navigating to the OpenCart page***')

    await page.goto('./')

  logger.debug('***Opencart Application Opened***')
 


  logger.info('***Creating object for Homepage***')

  const hp=new Homepage(page);

  logger.info('***Object Created***')

  logger.info('***Clicking Myaccount link***')
  await  hp.clkmyacc();

  logger.debug('***Myaccount Clicked***')

  

  logger.info('***Clicking Login link***')

     await hp.clklogin();

    logger.debug('***Loginpage Opened***')

    logger.info('***Creating object for Login page***')

   const lp=new  loginpage(page);
  logger.debug('***Object Created ***')
  
    logger.info('***entering Username***')

     await   lp.fillusername('Bhavya5678@gmail.com')

     logger.debug('***Username Entered***')

  
         logger.info('***entering password***')
          await lp.fillpassword('Bhavi1234!')
           logger.debug('***password Entered***')
      

        logger.info('***Clicking  Login button***')
          await lp.clklogin();
           logger.debug('***Login Button Clicked***')
  

    await expect(page).toHaveTitle('My Account')

    logger.trace('***Login Successfull***')



  }
  catch(err){

      logger.error('***Login Failed***');
    error(err.message);

  }




})
