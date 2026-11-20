import {existsSync,readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),version=process.versions.node.split('.').map(Number);
const checks=[{name:'Node.js >=22.13',ok:version[0]>22||(version[0]===22&&version[1]>=13),fix:'从 https://nodejs.org/en/download 安装LTS，重开终端'}];
for(const name of ['leaflet','gcoord']){let ok=true;try{require.resolve(name)}catch{ok=false}checks.push({name,ok,fix:'在项目目录运行 npm ci'})}
for(const name of ['trip.json','public/index.html','worker/index.js'])checks.push({name,ok:existsSync(name),fix:'从完整Skill包重新生成项目，勿只复制SKILL.md'});
let sqlite=true;try{await import('node:sqlite')}catch{sqlite=false}checks.push({name:'本地多人同步预览所需SQLite',ok:sqlite,fix:'使用Node.js 22.13或更新LTS'});
for(const check of checks)console.log(`${check.ok?'通过':'缺少'}：${check.name}${check.ok?'':'；'+check.fix}`);
if(existsSync('trip.json')){const t=JSON.parse(readFileSync('trip.json'));console.log('清单模式：'+t.packingMode);if(t.packingMode==='shared')console.log('本地可预览共享清单；公网共享仍需配置自己的D1并部署，doctor不代表云端已就绪。');console.log('地图底图和天气需要网络；链接导航不需要地图密钥；自动路线查询需AMAP_WEB_KEY。')}
if(checks.some(x=>!x.ok))process.exitCode=1;
