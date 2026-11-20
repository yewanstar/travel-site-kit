// Attach nearby POI coordinates to the service network without changing queried roads.
// Larger gaps need an explicit, reviewed access/transfer part in the trip data.
export function connectMapRoutes(trip){
 const distance=(a,b)=>Math.hypot((a[0]-b[0])*Math.cos(a[1]*Math.PI/180),a[1]-b[1])*111195;
 for(const day of trip.days||[])for(let i=0;i<(day.legs||[]).length;i++){const leg=day.legs[i],from=(day.stops[i].exit||day.stops[i]).wgs84,to=day.stops[i+1].wgs84;leg.mapParts||={};const modes=new Set([...Object.keys(leg.mapParts),...Object.keys(leg.geometry||{})]);for(const mode of modes){const raw=leg.mapParts[mode]||(leg.geometry?.[mode]?[{kind:mode,coordinates:leg.geometry[mode]}]:[]);if(!raw.length)continue;let previous=from;const parts=[];const connect=next=>{const gap=distance(previous,next);if(gap>40)throw Error(day.date+' 第'+(i+1)+'段 '+mode+'地图缺少'+Math.round(gap)+'米衔接，请核对入口和实际接入路线');if(gap>.05)parts.push({kind:'access',schematic:true,label:'定位点与路网接入',coordinates:[previous,next]});previous=next};for(const part of raw){if(!part.coordinates?.length)continue;connect(part.coordinates[0]);parts.push(part);previous=part.coordinates.at(-1)}connect(to);leg.mapParts[mode]=parts}}
 return trip;
}
