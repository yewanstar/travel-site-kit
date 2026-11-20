export function validate(trip){
 const errors=[];if(!trip.id||!trip.title||!trip.timezone)errors.push('缺少id、title或timezone');
 if(!/^[a-zA-Z0-9-]+$/.test(trip.id||''))errors.push('id只允许英文字母、数字和连字符');
 if(!['local','shared'].includes(trip.packingMode))errors.push('packingMode须为local或shared');
 if(!['taxi','transit'].includes(trip.defaultTransport))errors.push('defaultTransport须为taxi或transit，步行按路段设置');
 if(!Array.isArray(trip.days)||!trip.days.length)errors.push('至少需要一天行程');
 const ids=new Set();for(const day of trip.days||[]){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day.date))errors.push('日期须为YYYY-MM-DD');
  const points=new Map();for(const p of day.stops||[]){
   if(ids.has(p.id)||!p.id||!p.name)errors.push('地点id须唯一且有名称');ids.add(p.id);points.set(p.id,p);
   if(!Array.isArray(p.wgs84)||p.wgs84.length!==2||!Number.isFinite(p.wgs84[0])||!Number.isFinite(p.wgs84[1])||Math.abs(p.wgs84[0])>180||Math.abs(p.wgs84[1])>90)errors.push(p.id+'缺少有效WGS84经纬度');
   if(!trip.demo&&!/^https:\/\//.test(p.locationSource||''))errors.push(p.id+'缺少可核对的地点来源链接');
   for(const image of p.images||[])if(/^(\/|[A-Za-z]:)/.test(image.src)||image.src.includes('..'))errors.push('图片须为项目内相对路径或HTTPS链接');
  }
  const legs=day.legs||[];if(legs.length!==Math.max(0,(day.stops||[]).length-1))errors.push('每两站之间应有一个路段');
  legs.forEach((leg,i)=>{if(leg.from!==day.stops[i]?.id||leg.to!==day.stops[i+1]?.id)errors.push('路段顺序必须对应当天地点顺序');if(!['taxi','transit','walk'].includes(leg.mode))errors.push('交通方式须为taxi/transit/walk');if(leg.geometry&&!leg.routeSource)errors.push('道路几何必须有routeSource');if(leg.planningMinutes!==undefined&&(!Number.isFinite(leg.planningMinutes)||leg.planningMinutes<0))errors.push('计划分钟数无效')});
 }
 if(errors.length)throw new Error(errors.join('\n'));return trip;
}
