import {readFile,writeFile} from 'node:fs/promises';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const [shell,css,engine,app]=await Promise.all(['shell.html','style.css','engine.mjs','app.js'].map(read));
await writeFile(new URL('index.html',import.meta.url),shell.replace('/*STYLE*/',()=>css).replace('/*SCRIPT*/',()=>engine.replace(/\nexport \{CORPUS,Engine\};\n?$/,'')+'\n'+app));
