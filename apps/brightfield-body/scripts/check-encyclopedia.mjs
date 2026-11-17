import {build} from 'esbuild';
import {mkdir,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const directory=resolve('node_modules/.cache/brightfield-encyclopedia');await mkdir(directory,{recursive:true});const file=directory+'/checks.mjs';
try{await build({entryPoints:['scripts/encyclopedia-cases.mjs'],bundle:true,platform:'node',format:'esm',packages:'external',outfile:file});await import(pathToFileURL(file));}finally{await rm(directory,{recursive:true,force:true});}
