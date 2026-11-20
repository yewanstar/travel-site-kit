import {cp,mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
import {resolve,relative} from 'node:path';import {fileURLToPath} from 'node:url';
const args=process.argv.slice(2),target=args[0];if(!target){console.error('用法：node scripts/init.mjs <新项目目录> [--local] [--data <trip.json>] [--example nanjing]');process.exit(1)}
const dest=resolve(target),template=fileURLToPath(new URL('../assets/template/',import.meta.url));
try{if((await readdir(dest)).length)throw new Error('目标目录必须为空，避免覆盖已有项目')}catch(e){if(e.code!=='ENOENT')throw e}
await mkdir(dest,{recursive:true});
await cp(template,dest,{recursive:true,filter:source=>!relative(template,source).split(/[\\/]/).some(x=>['node_modules','dist','.local','.wrangler'].includes(x))});
const exampleIndex=args.indexOf('--example');if(exampleIndex>=0){const name=args[exampleIndex+1];if(name!=='nanjing')throw new Error('可用完整案例：--example nanjing');const source=fileURLToPath(new URL('../assets/examples/nanjing/',import.meta.url));await cp(resolve(source,'trip.json'),resolve(dest,'trip.json'));await cp(resolve(source,'images'),resolve(dest,'public/images'),{recursive:true});await cp(resolve(source,'research'),resolve(dest,'research'),{recursive:true});await cp(resolve(source,'IMAGES.md'),resolve(dest,'IMAGES.md'))}
const dataIndex=args.indexOf('--data');if(dataIndex>=0){if(!args[dataIndex+1])throw new Error('--data后需要文件路径');await cp(resolve(args[dataIndex+1]),resolve(dest,'trip.json'))}
const tripPath=resolve(dest,'trip.json'),trip=JSON.parse(await readFile(tripPath,'utf8'));if(args.includes('--local'))trip.packingMode='local';await writeFile(tripPath,JSON.stringify(trip,null,2)+'\n');
console.log('项目已生成：'+dest);console.log('接下来在项目目录运行：npm ci → npm run doctor → npm run build → npm run dev');console.log('示例数据需替换并核验；多人云端部署见references/deployment.md。');
