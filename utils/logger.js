
// Trace/Info/Debug/Error/Warn

const { errorMonitor } = require('events');
const fs=require('fs')
const path=require('path')

      const logfile=path.join(__dirname,'..','playwright.log')

      const LOG_LEVEL='Debug';

      const levels={

          Trace : 0,
          Debug : 1,
          Info : 2 ,
          Error : 3,
          Warn : 4

      }

      function log(message,level="Info"){


        if(levels[level] < levels[LOG_LEVEL]){

          return;
        }

        const timestamp=new Date().toISOString();
     const loggerMessage = `[${timestamp}] [${level}] ${message}`;

    console.log(loggerMessage);
    fs.appendFileSync(logfile, loggerMessage + "\n");

      }

      function trace(message){

        log(message,'Trace');


      }

      function info(message){
        log(message,'Info');

      }

      
      function debug(message){

        log(message,'Debug');

      }

      
      function error(message){

        log(message,'ERROR');


      }

      
      function warn(message){

        log(message,'Warn');


      }

      module.exports={log,info,trace,error,warn,debug};






