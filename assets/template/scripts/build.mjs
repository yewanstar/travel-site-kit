import {cp,mkdir,rm,readFile,writeFile} from 'node:fs/promises';
import {validate} from './validate.mjs';
import {auditContent} from './quality.mjs';
import {connectMapRoutes} from './map-data.mjs';
const trip=connectMapRoutes(validate(JSON.parse(await readFile('trip.json','utf8'))));
const issues=auditContent(trip);if(issues.length)throw new Error('完整路书尚未补齐：\n'+issues.join('\n'));
await rm('dist',{recursive:true,force:true});await mkdir('dist/client/vendor',{recursive:true});await mkdir('dist/server',{recursive:true});
await cp('public','dist/client',{recursive:true});await writeFile('dist/client/trip.json',JSON.stringify(trip,null,2));
for(const [source,target] of [['leaflet/dist/leaflet.js','leaflet.js'],['leaflet/dist/leaflet.css','leaflet.css'],['leaflet/LICENSE','leaflet-LICENSE'],['gcoord/dist/gcoord.global.prod.js','gcoord.js'],['gcoord/LICENSE','gcoord-LICENSE']])await cp('node_modules/'+source,'dist/client/vendor/'+target);
await cp('worker/index.js','dist/server/index.js');
console.log('已生成dist/client静态网站及dist/server共享清单服务。');
// Every generated HTML refers to the exact JS/CSS content it was built with.
const {createHash}=await import('node:crypto');
const digest=value=>createHash('sha256').update(value).digest('hex').slice(0,16);
// Version nested ES imports before hashing the entry point.
for(const name of ['decision.js','app.js']){
 const path='dist/client/'+name;
 let source=await readFile(path,'utf8');
 for(const [,dep] of source.matchAll(/from '\.\/([a-z]+\.js)'/g)){
  const version=digest(await readFile('dist/client/'+dep));
  source=source.replace("'./"+dep+"'", "'./"+dep+"?v="+version+"'");
 }
 await writeFile(path,source);
}
let html=await readFile('dist/client/index.html','utf8');
const refs=[...html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))(?:\?[^"#]*)?"/g)];
for(const match of refs){const name=match[1];if(/^https?:/.test(name))continue;const version=digest(await readFile('dist/client/'+name));html=html.replace(match[0],match[0].replace(/"[^"]+"$/, '"'+name+'?v='+version+'"'));}
const build=digest(html+await readFile('dist/client/trip.json','utf8'));
html=html.replace('<html ','<html data-build="'+build+'" ');
await writeFile('dist/client/index.html',html);console.log('页面构建版本：'+build);
