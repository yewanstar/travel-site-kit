import {readFile,writeFile} from 'node:fs/promises';
const trip=JSON.parse(await readFile('trip.json','utf8'));
const params=new URLSearchParams({latitude:trip.center.lat,longitude:trip.center.lon,timezone:trip.timezone,start_date:trip.days[0].date,end_date:trip.days.at(-1).date,hourly:'temperature_2m,weather_code,precipitation_probability',daily:'sunrise,sunset,temperature_2m_max,temperature_2m_min'});
const response=await fetch('https://api.open-meteo.com/v1/forecast?'+params);const raw=await response.json();
if(!response.ok||raw.error){console.error('未取得天气，保留现有数据。预报日期须处于服务支持范围：'+(raw.reason||response.status));process.exit(1)}
const names=code=>code===0?'晴':code===1?'大部晴':code===2?'多云':code===3?'阴':code<50?'雾':code<70?'雨':code<80?'雪':code<90?'阵雨':'雷雨';
trip.weather={checkedAt:new Date().toISOString(),source:'https://open-meteo.com/en/docs',days:raw.daily.time.map((date,i)=>({date,sunset:raw.daily.sunset[i],periods:['06','09','12','15','18','21'].map(h=>{const k=raw.hourly.time.indexOf(date+'T'+h+':00');return {time:h+':00',temperature:raw.hourly.temperature_2m[k],weather:names(raw.hourly.weather_code[k]),rainProbability:raw.hourly.precipitation_probability[k]}})}))};
await writeFile('trip.json',JSON.stringify(trip,null,2)+'\n');await writeFile('.local/weather-raw.json',JSON.stringify(raw,null,2)).catch(()=>{});console.log('已写入分时天气和同源日落；运行npm run build更新网站。');
