import test from 'node:test';
import assert from 'node:assert/strict';
import {zipSync} from 'fflate';
import {createProjectZip,readProjectZip,safeProjectPath} from '../dist/web/zip.js';
test('ZIP writer/importer preserve nested UTF-8 project paths',()=>{const input={'index.html':new TextEncoder().encode('<p>ok</p>'),'assets/شعار.txt':new TextEncoder().encode('native')};const decoded=readProjectZip(createProjectZip(input));assert.equal(new TextDecoder().decode(decoded['index.html']),'<p>ok</p>');assert.equal(new TextDecoder().decode(decoded['assets/شعار.txt']),'native');});
test('ZIP extraction rejects traversal, absolute paths and Windows alternate streams',()=>{for(const path of ['../outside','/absolute','a\\b','C:drive','assets/file.txt:stream'])assert.throws(()=>safeProjectPath(path));const malicious=zipSync({'../escape.txt':new TextEncoder().encode('x')});assert.throws(()=>readProjectZip(malicious),/Unsafe project path/);});
