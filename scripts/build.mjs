import { mkdir, cp } from 'node:fs/promises';
await mkdir('public', {recursive:true});
for (const path of ['index.html','logo.png','challenge']) await cp(path,'public/'+path,{recursive:true});
