import {rm,mkdir,cp} from 'node:fs/promises';
import {build} from 'esbuild';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});await cp('public','dist',{recursive:true});
await build({entryPoints:['public/app.js'],bundle:true,format:'esm',target:'es2022',minify:true,outfile:'dist/app.js',legalComments:'eof'});
console.log('Built private 3D anatomy explorer in dist/');
