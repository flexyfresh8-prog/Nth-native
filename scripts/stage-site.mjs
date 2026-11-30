import {cp,mkdir,rm} from 'node:fs/promises';
await rm('site',{recursive:true,force:true});
await mkdir('site/web',{recursive:true});
await cp('index.html','site/index.html');
await cp('web/style.css','site/web/style.css',{recursive:true});
await mkdir('site/dist/web',{recursive:true});
await cp('dist/web/app.js','site/dist/web/app.js');
await mkdir('site/dist/runtime',{recursive:true});
await cp('dist/runtime/nth_runtime.hpp','site/dist/runtime/nth_runtime.hpp');
