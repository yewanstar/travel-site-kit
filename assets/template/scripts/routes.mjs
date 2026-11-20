import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';const require=createRequire(import.meta.url),gcoord=require('gcoord');
const key=process.env.AMAP_WEB_KEY;if(!key){console.error('缺少AMAP_WEB_KEY。申请高德Web服务Key后仅放入环境变量；见Skill的dependencies.md。');process.exit(1)}
const trip=JSON.parse(await readFile('trip.json','utf8'));
const gcj=p=>(p.gcj02||gcoord.transform(p.wgs84,gcoord.WGS84,gcoord.GCJ02)).map(x=>Number(x.toFixed(6)));
for(const day of trip.days)for(const leg of day.legs){
 const origin=day.stops.find(p=>p.id===leg.from),from=origin.exit||origin,to=day.stops.find(p=>p.id===leg.to);const type=leg.mode==='walk'?'walking':leg.mode==='transit'?'transit/integrated':'driving';
 const params=new URLSearchParams({key,origin:gcj(from).join(','),destination:gcj(to).join(','),...(leg.mode==='transit'?{city:trip.city,cityd:trip.city}:{})});
 const response=await fetch('https://restapi.amap.com/v3/direction/'+type+'?'+params);const data=await response.json();
 if(data.status!=='1')throw new Error('路线查询失败：'+data.info);
 const route=leg.mode==='transit'?data.route?.transits?.[0]:data.route?.paths?.[0];if(!route)throw new Error('未返回可用路线：'+from.name+'→'+to.name);
 const polylines=leg.mode==='transit'?[]:(route.steps||[]).flatMap(s=>(s.polyline||'').split(';').filter(Boolean).map(s=>gcoord.transform(s.split(',').map(Number),gcoord.GCJ02,gcoord.WGS84)));
 leg.estimates={...leg.estimates,[leg.mode]:{minutes:Math.ceil(Number(route.duration)/60),meters:Number(route.distance),checkedAt:new Date().toISOString()}};
 if(polylines.length){leg.geometry={...leg.geometry,[leg.mode]:polylines};leg.routeSource='https://lbs.amap.com/api/webservice/guide/api/direction'}
}
await writeFile('trip.json',JSON.stringify(trip,null,2)+'\n');console.log('已保存查询时长和可用道路几何。公交路线仍需核对出入口、换乘和方向；不把当前路况当未来保证。');
