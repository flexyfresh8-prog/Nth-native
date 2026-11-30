import {execFileSync} from 'node:child_process';
import {copyFile,mkdir} from 'node:fs/promises';
import {build} from 'esbuild';
execFileSync(process.execPath,['node_modules/typescript/bin/tsc','-p','tsconfig.json'],{stdio:'inherit'});
await mkdir('dist/web',{recursive:true});
await build({entryPoints:['web/main.ts'],bundle:true,format:'esm',target:'es2020',outfile:'dist/web/app.js'});
await mkdir('dist/runtime',{recursive:true});
await copyFile('runtime/nth_runtime.hpp','dist/runtime/nth_runtime.hpp');
