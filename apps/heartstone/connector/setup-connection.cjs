'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const SITE='https://svobodaverse-heartstone.bodalove7.chatgpt.site';
try{
 const dir=path.join(os.homedir(),'Svobodaverse_Shared','linked-connector');fs.mkdirSync(dir,{recursive:true,mode:0o700});
 const downloads=path.join(os.homedir(),'Downloads'),file=process.argv[2]||fs.readdirSync(downloads).filter(n=>/^Svobodaverse_Laptop_Connection(?: \(\d+\))?\.json$/.test(n)).map(n=>path.join(downloads,n)).sort((a,b)=>fs.statSync(b).mtimeMs-fs.statSync(a).mtimeMs)[0];
 if(!file)throw Error('Download the private connection from Connections on your website first.');
 if(fs.lstatSync(file).isSymbolicLink()||fs.statSync(file).size>16000)throw Error('The connection file was not accepted.');
 const config=JSON.parse(fs.readFileSync(file,'utf8'));if(config.schema!=='svobodaverse-laptop-connection/1'||config.site!==SITE||!/^[a-z0-9-]{36}$/.test(config.deviceId)||!/^[a-f0-9]{64}$/.test(config.deviceToken)||typeof config.sitesAccess!=='string')throw Error('This is not a recognized Svobodaverse connection.');
 const target=path.join(dir,'connection.json');if(fs.existsSync(target)){if(fs.lstatSync(target).isSymbolicLink())throw Error('Private target is a symbolic link.');fs.copyFileSync(target,target+'.previous');}
 fs.writeFileSync(target,JSON.stringify(config),{mode:0o600});if(path.resolve(file)!==path.resolve(target))fs.unlinkSync(file);
 console.log('Private laptop connection installed. It was removed from Downloads. Keep the connector folder private.');
 console.log('Run START_CONNECTOR.cmd in this folder. No API key is needed by the laptop connector.');
}catch(e){console.error(e.message);process.exitCode=1;}
