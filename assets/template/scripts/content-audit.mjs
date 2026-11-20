import {connectMapRoutes} from './map-data.mjs';
import {readFile} from 'node:fs/promises';import {auditContent} from './quality.mjs';
const trip=JSON.parse(await readFile('trip.json','utf8')),issues=auditContent(connectMapRoutes(trip));if(trip.profile!=='full'){console.log('当前是原型/简版数据；此结果不能证明完成真实路书复现。')}else if(issues.length){console.error('内容尚未完成：\n'+issues.map(x=>' - '+x).join('\n'));process.exitCode=1}else console.log('通过：游览内容、来源、天气和时间预留字段完整；事实仍需按来源核对，不等同于预约已完成。');
