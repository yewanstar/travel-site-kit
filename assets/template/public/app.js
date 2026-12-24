import {canCompare, decisionPanel} from './decision.js';
import {minutes,compare,arrivalText} from './timing.js';
(async()=>{
 const $=s=>document.querySelector(s),trip=await(await fetch('trip.json',{cache:'no-store'})).json();window.travelTrip=trip;window.dispatchEvent(new CustomEvent('trip-ready',{detail:trip}));
 let dayIndex=0,mode=trip.defaultTransport||'transit',userPreference=false,map,miniMaps=[],opened=new Set(),zoom=1;let selectedMapRoute=-1;const initialView=new URL(location.href).searchParams,requestedDay=Number(initialView.get('day'))-1;if(Number.isInteger(requestedDay)&&requestedDay>=0&&requestedDay<trip.days.length)dayIndex=requestedDay;const requestedSegment=Number(initialView.get('segment'))-1;if(Number.isInteger(requestedSegment)&&requestedSegment>=0&&requestedSegment<trip.days[dayIndex].legs.length)selectedMapRoute=requestedSegment;if(['transit','taxi'].includes(initialView.get('mode'))){mode=initialView.get('mode');userPreference=true}const routeModes=new Map(),labels={taxi:'打车',transit:'地铁／公交',walk:'步行'};
 function launchTrial(di,index,at,via,share=false) {
   const day=trip.days[di], leg=day.legs[index];
   if(!canCompare(leg))return;
   const dialog=$('#decision'), key=day.date+'-'+index;
   const state={
     at:minutes(at)===null?leg.departBy:at,
     mode:leg.mode==='walk'?'walk':(['transit','taxi'].includes(via)?via:leg.mode)
   };
   decisionPanel({trip,dayIndex:di,index,state,el,labels,nav,
     openRoute() {
       dayIndex=di;
       selectedMapRoute=index;
       routeModes.set(key,{...state});
       $('.map-disclosure').open=true;
       render();
       $('#route-'+di+'-'+index+'>details').open=true;
       $('#active-route a').focus({preventScroll:true});
       $('.map-overview').scrollIntoView({behavior:'instant'});
     }
   });
   dialog.showModal();
   dialog.scrollTop=0;
   if(share){
     const handoff=dialog.querySelector('.handoff');
     if(handoff){
       handoff.open=true;
       handoff.querySelector('button').focus();
     }
   }
 }
 function planText(day,i) {
   const plan=routeModes.get(day.date+'-'+i);
   if(!plan?.at)return '';
   const result=compare(day.legs[i],plan.at,plan.mode);
   return result?plan.at+' '+labels[plan.mode]+'出发 · 预计 '+arrivalText(result)+' 到':'';
 }
 function deadline(day,leg,i) {
   const plan=routeModes.get(day.date+'-'+i);
   return el('span',{class:'deadline'},
     leg.departBy?el('strong',{},plan?.at||leg.departBy):leg.deadline||'',
     leg.departBy?el('span',{},plan?.at?labels[plan.mode]+'出发':'前出发'):null);
 }
 function el(tag,attrs={},...kids){const n=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k.startsWith('on'))n.addEventListener(k.slice(2).toLowerCase(),v);else if(v!==undefined&&v!==null)n.setAttribute(k,String(v))}for(const x of kids.flat(Infinity))if(x!==null&&x!==undefined)n.append(x instanceof Node?x:document.createTextNode(String(x)));return n}
 const badge=n=>el('span',{class:'badge','aria-label':'第'+n+'站'},n);
 const link=(text,url,cls='source-link')=>el('a',{href:url,class:cls,target:'_blank',rel:'noopener noreferrer'},text);
 function disclosure(title,id,...children){const node=el('details',{'data-state':id},el('summary',{},title),...children);if(opened.has(id))node.open=true;return node}
 const gcj=p=>(p.gcj02||gcoord.transform(p.wgs84,gcoord.WGS84,gcoord.GCJ02)).map(x=>+x.toFixed(6));
 function nav(from,to,type,label){const s=gcj(from),d=gcj(to),ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),base={sourceApplication:'travel-site-kit',slon:s[0],slat:s[1],sname:from.name,dlon:d[0],dlat:d[1],dname:to.name,dev:'0'};let href;
  if(ios||/Android|HarmonyOS/.test(ua)){if(type==='taxi')href='amapuri://drive/takeTaxi?'+new URLSearchParams(base);else if(type==='walk')href='amapuri://openFeature?'+new URLSearchParams({sourceApplication:'travel-site-kit',featureName:'OnFootNavi',lat:d[1],lon:d[0],dev:'0'});else href=(ios?'iosamap://path?':'amapuri://route/plan?')+new URLSearchParams({...base,t:'1'})}
  else href='https://uri.amap.com/navigation?'+new URLSearchParams({from:s.join(',')+','+from.name,to:d.join(',')+','+to.name,mode:{taxi:'car',transit:'bus',walk:'walk'}[type],src:'travel-site-kit',callnative:'1'});
  return el('a',{class:'nav-link',href},label||{taxi:'高德打车',transit:'高德公共交通',walk:'高德步行导航'}[type])}
 function showImage(image){const viewer=$('#viewer'),img=$('#viewer-image');zoom=1;$('#viewer-title').textContent=image.alt||'查看图片';$('#viewer-status').textContent='图片加载中…';img.hidden=true;img.alt=image.alt||'';img.onload=()=>{img.hidden=false;$('#viewer-status').textContent='';fitImage()};img.onerror=()=>{$('#viewer-status').replaceChildren(el('span',{},'图片未能加载。'),image.source?link('查看原始出处',image.source):el('button',{onClick:()=>showImage(image)},'重试'))};img.src=image.src;viewer.showModal();if(img.complete&&img.naturalWidth){img.hidden=false;$('#viewer-status').textContent='';fitImage()}}
 function fitImage(){const img=$('#viewer-image'),box=$('#viewer-scroll');if(!img.naturalWidth)return;const fit=Math.min(box.clientWidth-24,(box.clientHeight-24)*img.naturalWidth/img.naturalHeight);img.style.width=Math.max(1,fit)*zoom+'px'}
 function photo(image,name){const button=el('button',{class:'photo-button'+(image.fit==='contain'?' documentary':''),'aria-label':'放大'+(image.alt||name),onClick:()=>showImage(image)},el('img',{src:image.src,alt:image.alt||name,loading:'lazy',decoding:'async',onError:e=>{e.target.closest('button').replaceWith(image.source?link('查看图片来源',image.source):el('span',{},'图片未能加载'))}}));return button}
 function sources(values,id){return disclosure('相关来源',id,el('div',{},(values||[]).map(s=>el('p',{},link(s.title,s.url)))))}
 function background(p){
  const b=p.background;if(!b)return null;
  const points=(b.points||[]).map((x,i)=>{
   const refs=(x.sources||[]).map(ref=>el('p',{class:'secondary'},link(ref.title,ref.url)));
   return disclosure(x.name,'story-'+p.id+'-'+i,el('p',{},x.text),x.look?el('p',{class:'look'},'现场看：'+x.look):null,refs);
  });
  const content=el('div',{class:'story'},el('p',{},b.text),points);
  return disclosure('景点背景','history-'+p.id,content,sources(b.sources||[],'history-sources-'+p.id));
 }

 function routeName(day,i,short=false){const a=day.stops[i].exit||day.stops[i],b=day.stops[i+1];return (short?(a.shortName||a.name):a.name)+' → '+(short?(b.shortName||b.name):b.name)}
 function guideOrigin(g,p,i){if(g.steps[i].walkFrom)return g.steps[i].walkFrom;for(let j=i-1;j>=0;j--)if(g.steps[j].wgs84)return {name:g.steps[j].title,wgs84:g.steps[j].wgs84};return p}
 const samePoint=(a,b)=>a.wgs84&&b.wgs84&&Math.abs(a.wgs84[0]-b.wgs84[0])+Math.abs(a.wgs84[1]-b.wgs84[1])<0.00002;
 function lineText(text,lines=[]){return text.split(/(\d+号线)/g).map(part=>{const match=part.match(/^(\d+)号线$/),line=match&&lines.find(x=>String(x.number)===match[1]);return line?el('span',{class:'metro inline-metro',style:'--metro:'+line.color},el('b',{},line.number),'号线'):part})}
 function guide(p){const g=p.guide;if(!g)return null;const content=el('div',{class:'guide-content'},g.intro?el('p',{},g.intro):null,el('ol',{class:'guide-steps'},(g.steps||[]).map((s,i)=>el('li',{},el('strong',{},s.title),el('p',{},s.text),s.wgs84&&!samePoint(guideOrigin(g,p,i),s)?nav(guideOrigin(g,p,i),{name:s.title,wgs84:s.wgs84},'walk','步行到此处'):null))),g.total?el('p',{},g.total):null,g.image?disclosure('线路简图','diagram-'+p.id,el('div',{class:'guide-figure'},photo({src:g.image,alt:p.name+'游线图',source:g.source},p.name))):null);if(g.source)content.append(disclosure('游线依据','guide-source-'+p.id,el('p',{},link('核对原始导览',g.source)),g.checkedAt?el('p',{},'核对日期：'+g.checkedAt):null));return disclosure(g.title||'园内怎么逛','guide-'+p.id,content)}
 let mapObservers=[],panelMaps=[];
 function scenicMap(p){const g=p.guide;if(!g||(!g.mapParts?.length&&!g.mapPoints?.length))return null;const holder=el('div',{class:'guide-map',id:'scenic-'+p.id,'aria-label':p.name+'内部地图'}),fit=el('button',{type:'button'},'全图'),large=el('button',{type:'button'},'放大'),panel=el('section',{class:'scenic-panel','data-scenic':p.id},el('div',{class:'scenic-map-tools'},el('h4',{},p.mapTitle||'园内地图'),el('div',{},fit,large)),holder);let instance,bounds;const initialise=()=>{if(instance)return;instance=L.map(holder,{scrollWheelZoom:false});miniMaps.push(instance);L.tileLayer(trip.map.tileUrl,{attribution:trip.map.attribution,maxZoom:19}).addTo(instance);const positions=[],arrowMarkers=[];
  for(const part of g.mapParts||[]){const coordinates=part.coordinates.map(c=>[c[1],c[0]]);positions.push(...coordinates);L.polyline(coordinates,{color:'#866449',weight:4}).addTo(instance);const k=Math.floor(coordinates.length/2),a=coordinates[Math.max(0,k-1)],b=coordinates[Math.min(coordinates.length-1,k+1)],angle=Math.atan2((b[1]-a[1])*Math.cos(a[0]*Math.PI/180),b[0]-a[0])*180/Math.PI;arrowMarkers.push(L.marker(coordinates[k],{icon:L.divIcon({className:'map-icon',html:'<span class="direction-arrow" style="color:#866449;transform:rotate('+angle+'deg)">↑</span>',iconSize:[24,24],iconAnchor:[12,12]})}).addTo(instance))}
  const points=g.mapPoints||g.steps.map((s,i)=>({...s,name:s.title,number:i+1})).filter(s=>s.wgs84),groups=new Map();for(const point of points){const key=point.wgs84.map(x=>x.toFixed(6)).join(',');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(point)}
  let labelIndex=0;for(const group of groups.values()){const labelSide=labelIndex++%2?'right':'left';const point=group[0],pos=[point.wgs84[1],point.wgs84[0]];positions.push(pos);L.marker(pos,{icon:L.divIcon({className:'scenic-icon',html:group.some(x=>x.number)?'<div class="map-stack">'+group.map(x=>'<span class="badge">'+x.number+'</span>').join('')+'</div>':'<span class="scenic-point"></span>',iconSize:[group.some(x=>x.number)?32*group.length:12,32],iconAnchor:[group.some(x=>x.number)?16*group.length:6,16]})}).addTo(instance).bindTooltip(group.map(x=>x.name).join(' / '),{permanent:true,direction:labelSide,offset:[labelSide==='left'?-12:12,0],className:'map-pin-name'})}
  if(positions.length){bounds=L.latLngBounds(positions);instance.fitBounds(bounds,{padding:[38,38],maxZoom:g.mapParts?.length?18:17})}instance.invalidateSize();const updateArrows=()=>{const landmarks=points.map(p=>instance.latLngToContainerPoint([p.wgs84[1],p.wgs84[0]]));for(const arrow of arrowMarkers){const pos=instance.latLngToContainerPoint(arrow.getLatLng());arrow.setOpacity(landmarks.some(p=>p.distanceTo(pos)<27)?0:1)}};instance.on('zoomend moveend',updateArrows);updateArrows();};
  const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){initialise();observer.disconnect()}},{rootMargin:'220px'});observer.observe(holder);mapObservers.push(observer);fit.onclick=()=>{initialise();instance.fitBounds(bounds,{padding:[38,38],maxZoom:18})};large.onclick=()=>{initialise();const expanded=panel.classList.toggle('expanded');holder.style.height=expanded?'min(65dvh,560px)':'';large.textContent=expanded?'收起':'放大';instance.invalidateSize();instance.fitBounds(bounds,{padding:[40,40],maxZoom:18})};if(g.mapNote)panel.append(disclosure('地图资料','map-info-'+p.id,el('p',{},g.mapNote),g.source?link('原始导览',g.source):null));return panel}
 function showSheet(title,content){panelMaps.forEach(m=>m.remove());panelMaps=[];$('#sheet-title').textContent=title;$('#sheet-content').replaceChildren(content);document.querySelectorAll('.menu[open]').forEach(x=>x.open=false);if(!$('#sheet').open)$('#sheet').showModal()}
 function allGuides(){const list=[];trip.days.forEach((d,di)=>{d.stops.forEach(p=>{if(p.guide&&(p.guide.mapParts?.length||p.guide.mapPoints?.length))list.push({p,di,target:'stop-'+p.id})});d.legs.forEach((leg,i)=>{if(leg.guide)list.push({p:{id:'leg-'+d.date+'-'+i,name:routeName(d,i),guide:leg.guide},di,target:'route-'+di+'-'+i})})});return list}
 function jumpToGuide(item){dayIndex=item.di;selectedMapRoute=-1;$('#sheet').close();render();const target=document.getElementById('scenic-'+item.p.id)||document.getElementById(item.target);if(target){if(target.closest('details'))target.closest('details').open=true;target.scrollIntoView({behavior:'instant',block:'center'})}}
 function showMaps(){showSheet('园内地图',el('div',{class:'map-index'},allGuides().map(item=>el('button',{type:'button',onClick:()=>jumpToGuide(item)},item.p.guide.image?el('img',{src:item.p.guide.image,alt:''}):el('span',{class:'map-index-symbol','aria-hidden':'true'},'⌖'),el('span',{},item.p.name,el('small',{},'第'+(item.di+1)+'天'))))))}
 function sourceIndex(){const values=new Map(),add=s=>{if(s?.url&&!values.has(s.url))values.set(s.url,s)};for(const day of trip.days){for(const p of day.stops){p.background?.sources?.forEach(add);p.images?.forEach(x=>add({title:x.alt,url:x.source}));if(p.guide?.source)add({title:p.name+'导览',url:p.guide.source});if(p.locationSource)add({title:p.name+'位置',url:p.locationSource})}day.legs.forEach(l=>l.evidence?.forEach(add))}if(trip.weather?.source)add({title:'天气来源',url:trip.weather.source});return [...values.values()]}
 function showSources(){showSheet('查证来源',el('div',{},sourceIndex().map(s=>el('article',{class:'source-card'},el('h3',{},s.title),link('打开来源',s.url)))))}
 function showMeetups(){const points=trip.meetups||[];const content=el('div',{},points.length?points.map((p,i)=>el('article',{class:'meetup-card'},el('h3',{},p.name),el('p',{},p.address||''),el('p',{},p.text||''),el('button',{class:'nav-link',onClick:async e=>{try{await navigator.clipboard.writeText(p.name+' · '+(p.address||''));e.target.textContent='已复制';setTimeout(()=>e.target.textContent='复制位置',1000)}catch{e.target.after(el('p',{},p.name+' · '+(p.address||'')))}}},'复制位置'),p.locationSource?link('查看地图位置',p.locationSource):null,el('div',{class:'guide-map',id:'meetup-map-'+i}))):el('p',{},'会合位置待填写'));showSheet('会合位置',content);requestAnimationFrame(()=>points.forEach((p,i)=>{if(!p.wgs84)return;const m=L.map('meetup-map-'+i,{scrollWheelZoom:false}).setView([p.wgs84[1],p.wgs84[0]],17);L.tileLayer(trip.map.tileUrl,{attribution:trip.map.attribution,maxZoom:19}).addTo(m);L.marker([p.wgs84[1],p.wgs84[0]],{icon:L.divIcon({className:'map-icon',html:'<span class="badge">'+(i+1)+'</span>',iconSize:[32,32],iconAnchor:[16,16]})}).addTo(m).bindTooltip(p.name,{permanent:true,direction:'top',offset:[0,-16],className:'map-pin-name'});panelMaps.push(m)}))}
 function renderShell(){const dates=trip.days.map(x=>new Date(x.date+'T12:00:00+08:00')),weekday=d=>['周日','周一','周二','周三','周四','周五','周六'][d.getUTCDay()];$('#title').replaceChildren(...(trip.cover?.title||[trip.title]).flatMap((s,i)=>[i?el('br'):null,s]).filter(Boolean));$('#hero-date').replaceChildren(el('strong',{},dates[0].getUTCDate()+'—'+dates.at(-1).getUTCDate()),el('span',{},(dates[0].getUTCMonth()+1)+'月 · '+weekday(dates[0])+'至'+weekday(dates.at(-1))));$('#hero-places').textContent=trip.days.flatMap(d=>d.stops.filter(p=>p.kind==='attraction').map(p=>p.shortName||p.name)).join(' / ');$('.brand').replaceChildren(trip.title,el('small',{},'行程手记'));$('#footer-brand').replaceChildren(trip.title,el('small',{},trip.days[0].date+' — '+trip.days.at(-1).date));$('#weather-title').textContent=(trip.city||'')+'天气';if(trip.cover){$('#hero-visual').hidden=false;const cover=photo(trip.cover,trip.title);cover.querySelector('img').loading='eager';cover.querySelector('img').style.objectPosition=trip.cover.position||'center';$('#hero-visual').replaceChildren(cover);$('#cover-credit').hidden=false;$('#cover-credit div').replaceChildren(el('p',{},trip.cover.credit||''),link(trip.cover.license||'原图',trip.cover.source),trip.cover.licenseUrl?link('许可',trip.cover.licenseUrl):null)}else $('.hero').classList.add('no-photo');document.querySelectorAll('[data-panel]').forEach(button=>button.onclick=()=>({maps:showMaps,meetups:showMeetups,sources:showSources}[button.dataset.panel])());document.querySelectorAll('[data-switch-day]').forEach(button=>{if(+button.dataset.switchDay>=trip.days.length)button.hidden=true;button.onclick=()=>{dayIndex=+button.dataset.switchDay;selectedMapRoute=-1;document.querySelectorAll('.menu[open]').forEach(x=>x.open=false);render();$('#itinerary').scrollIntoView({behavior:'instant'})}});$('#sheet-close').onclick=()=>$('#sheet').close();$('#expand-traffic').onclick=e=>{const details=[...document.querySelectorAll('.leg-details')],expand=details.some(d=>!d.open);details.forEach(d=>d.open=expand);e.target.textContent=expand?'收起交通':'展开交通'};$('#map-fit').onclick=()=>{selectedMapRoute=-1;drawMap(trip.days[dayIndex])};$('#map-locate').onclick=()=>{const status=$('#map-status');status.hidden=false;status.textContent='正在获取位置…';if(!navigator.geolocation){status.textContent='浏览器不支持定位。';return}navigator.geolocation.getCurrentPosition(pos=>{L.circleMarker([pos.coords.latitude,pos.coords.longitude],{radius:8,color:'#fff',weight:3,fillColor:'#285c67',fillOpacity:1}).addTo(map).bindTooltip('我的位置').openTooltip();map.setView([pos.coords.latitude,pos.coords.longitude],16);status.textContent='定位精度约'+Math.round(pos.coords.accuracy)+'米';},()=>status.textContent='未能获取位置，请检查浏览器定位权限。',{timeout:12000,maximumAge:30000})};document.querySelectorAll('.menu a').forEach(a=>a.onclick=()=>a.closest('details').open=false)}

 function place(p,i){return el('article',{class:'stop',id:'stop-'+p.id},el('h3',{},badge(i+1),p.name),p.lead?el('p',{class:'stop-lead'},p.lead):null,p.reservation?el('p',{class:'arrival'},p.reservation):null,p.admission?el('div',{class:'admission'},el('p',{},p.admission.hours),el('p',{},p.admission.ticket),p.admission.action?link(p.admission.action,p.admission.url,'quiet-action'):null):null,p.images?.length?el('div',{class:'photos'+(p.images.length===1?' single':'')},p.images.map(x=>photo(x,p.name))):null,scenicMap(p),guide(p),background(p),p.food?disclosure('吃什么','food-'+p.id,el('p',{},p.food.plan),el('ul',{},(p.food.items||[]).map(x=>el('li',{},el('strong',{},x.name),el('p',{},x.text)))),p.food.source?el('p',{class:'secondary'},link('资料出处',p.food.source)):null):null,p.alternative?disclosure(p.alternative.title||'备选安排','alternative-'+p.id,el('p',{},p.alternative.text),p.alternative.source?el('p',{},link('查看开放依据',p.alternative.source)):null):null,disclosure('地点信息','location-'+p.id,el('p',{},p.address||p.name),p.exit?el('p',{},'离开时从'+p.exit.name+'出，下一段导航以此为起点。'):null,el('p',{},link('核对入口位置',p.locationSource||'#notes')),p.images?.length?disclosure('图片署名','credits-'+p.id,p.images.map(img=>el('p',{},img.credit||'',img.license?' · '+img.license:'',img.source?link('原图',img.source):null,img.licenseUrl?link('许可',img.licenseUrl):null))):null))}
 function legType(leg,key){return leg.mode==='walk'?'walk':routeModes.get(key)?.mode||(userPreference?mode:leg.mode||mode)}
 function transportDetails(day,leg,i){const key=day.date+'-'+i,from=day.stops[i].exit||day.stops[i],to=day.stops[i+1],type=legType(leg,key),option=leg.options?.[type],estimate=leg.estimates?.[type],available=leg.mode==='walk'?['walk']:['transit','taxi'];const detail=disclosure('交通详情','route-detail-'+key,el('div',{},planText(day,i)?el('strong',{class:'plan-text'},planText(day,i)):null,el('div',{class:'tabs route-modes'},available.map(value=>el('button',{'aria-pressed':type===value,onClick:()=>{if(value!==type){
  const current=routeModes.get(key);
  if(current?.at&&!compare(leg,current.at,value))return launchTrial(dayIndex,i,current.at,value);
  routeModes.set(key,{...current,mode:value});
 }
 render()}},labels[value]))),estimate?el('p',{class:'transport-time'},'查询约 '+estimate.minutes+' 分钟'+(estimate.walkingMeters!==undefined?' · 步行'+(estimate.walkingMeters/1000).toFixed(1)+'公里':'')):null,!routeModes.get(key)?.at&&type===leg.mode&&leg.planningMinutes!==undefined?el('p',{},'原计划预留 '+leg.planningMinutes+' 分钟（含缓冲）'):null,
 canCompare(leg)?el('button',{class:'check-leg',onClick:()=>{
   launchTrial(dayIndex,i,routeModes.get(key)?.at,type);
 }},'换个时间出发'):null,el('div',{},(option?.metro||(type==='transit'?leg.metro:[])||[]).map(line=>el('span',{class:'metro',style:'--metro:'+line.color},el('b',{},line.number),'号线'))),el('ol',{class:'transport-steps'},(option?.steps||(type===leg.mode?leg.steps:[])||[]).map(raw=>{const s=typeof raw==='string'?{text:raw}:raw;return el('li',{},el('p',{},lineText(s.text,option?.metro||leg.metro||[])),s.walkTo&&s.walkFrom&&!samePoint(s.walkFrom,s.walkTo)?nav(s.walkFrom,s.walkTo,'walk','步行到'+s.walkTo.name):null)})),nav(from,to,type),leg.guide?el('div',{},scenicMap({id:'leg-'+key,name:routeName(day,i),wgs84:from.wgs84,guide:leg.guide,mapTitle:'本段步行地图'}),guide({id:'leg-'+key,name:routeName(day,i),wgs84:from.wgs84,guide:leg.guide})):null,disclosure('时间和路线依据','estimate-'+key,el('p',{},estimate?.checkedAt?'查询时间：'+estimate.checkedAt+'。行程预留包含候车、步行和波动。':'尚未取得该方式实查时长。'),(leg.evidence||[]).map(s=>el('p',{},link(s.title,s.url))))));detail.classList.add('leg-details');return detail}
 function drawParts(instance,parts,routeId){const openRoute=()=>{const section=document.getElementById(routeId);section.querySelector('details').open=true;section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};const valid=parts.filter(p=>p.coordinates?.length);if(!valid.length)return;const coords=valid.flatMap(p=>p.coordinates).filter((p,i,a)=>!i||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);if(coords.length<2)return;const color=valid.every(p=>['walk','access'].includes(p.kind))?'#866449':'#285c67';L.polyline(coords.map(p=>[p[1],p[0]]),{color,weight:4,lineCap:'round',lineJoin:'round',className:'route-line'}).addTo(instance).on('click',openRoute);for(const part of valid){if(!part.schematic)continue;L.polyline(part.coordinates.map(p=>[p[1],p[0]]),{color:'#fdfcf9',weight:1.5,dashArray:'1 5',lineCap:'round',interactive:false}).addTo(instance);L.polyline(part.coordinates.map(p=>[p[1],p[0]]),{weight:14,opacity:0}).addTo(instance).bindTooltip(part.label||'站内衔接').on('click',openRoute)}const distances=coords.map((p,i)=>i?instance.distance([coords[i-1][1],coords[i-1][0]],[p[1],p[0]]):0),total=distances.reduce((a,b)=>a+b,0);for(const fraction of total>2000?[.35,.7]:[.55]){let covered=0,mid=1;for(;mid<coords.length-1;mid++){covered+=distances[mid];if(covered>=total*fraction)break}const a=coords[Math.max(0,mid-1)],b=coords[Math.min(coords.length-1,mid+1)],angle=Math.atan2((b[0]-a[0])*Math.cos(a[1]*Math.PI/180),b[1]-a[1])*180/Math.PI;L.marker([coords[mid][1],coords[mid][0]],{icon:L.divIcon({className:'map-icon',html:'<span class="direction-arrow" style="color:'+color+';transform:rotate('+angle+'deg)">↑</span>',iconSize:[24,24],iconAnchor:[12,12]})}).addTo(instance).on('click',openRoute)}}

 function drawMap(day){if(!map){map=L.map('map',{scrollWheelZoom:false,fadeAnimation:false});L.tileLayer(trip.map.tileUrl,{attribution:trip.map.attribution,maxZoom:19}).addTo(map);L.control.scale({imperial:false}).addTo(map);const north=L.control({position:'topright'});north.onAdd=()=>{const n=el('span',{class:'compass','aria-label':'地图上方为北'},'↑ N');return n};north.addTo(map)}else{map.eachLayer(layer=>{if(!(layer instanceof L.TileLayer))map.removeLayer(layer)})}
 const active=$('#active-route'),message=planText(day,selectedMapRoute);
 active.hidden=!message;
 if(message)active.replaceChildren(el('a',{href:'#route-'+dayIndex+'-'+selectedMapRoute},message+' ↓'),
   el('button',{type:'button',onClick:()=>{
     const plan=routeModes.get(day.date+'-'+selectedMapRoute);
     launchTrial(dayIndex,selectedMapRoute,plan.at,plan.mode,true);
   }},'分享'),
   el('button',{type:'button',onClick:()=>{routeModes.delete(day.date+'-'+selectedMapRoute);render()}},'撤销'));
 $('#map-routes').replaceChildren(...[-1,...day.legs.map((_,i)=>i)].map(i=>el('button',{'aria-pressed':selectedMapRoute===i,onClick:()=>{selectedMapRoute=i;drawMap(day)}},i===-1?'全部':(i+1)+' → '+(i+2))));const positions=[],groups=new Map();day.stops.forEach((stop,i)=>{if(selectedMapRoute!==-1&&i!==selectedMapRoute&&i!==selectedMapRoute+1)return;const p=selectedMapRoute===i&&stop.exit?{...stop,...stop.exit,id:stop.id}:stop;const pos=[p.wgs84[1],p.wgs84[0]],key=pos.map(x=>x.toFixed(6)).join(',');positions.push(pos);if(!groups.has(key))groups.set(key,{pos,visits:[]});groups.get(key).visits.push({p,i})});for(const {pos,visits}of groups.values()){const popup=el('div',{},visits.map(({p,i})=>el('p',{},el('a',{href:'#stop-'+p.id},'第'+(i+1)+'站 · '+p.name))));L.marker(pos,{icon:L.divIcon({className:'map-icon',html:'<div class="map-stack">'+visits.map(({i})=>'<span class="badge map-pin">'+(i+1)+'</span>').join('')+'</div>',iconSize:[visits.length*36,32],iconAnchor:[visits.length*18,16]})}).addTo(map).bindTooltip(visits.map(({p})=>p.shortName||p.name).filter((x,i,a)=>a.indexOf(x)===i).join(' / '),{permanent:true,direction:'top',offset:[0,-18],className:'map-pin-name'}).bindPopup(popup)}
  day.stops.forEach(p=>{if(selectedMapRoute!==-1||!p.exit||!p.guide?.mapParts)return;for(const part of p.guide.mapParts)L.polyline(part.coordinates.map(x=>[x[1],x[0]]),{color:'#aa947b',weight:3}).addTo(map).on('click',()=>{document.querySelector('[data-state="guide-'+p.id+'"]').open=true;document.getElementById('stop-'+p.id).scrollIntoView()});L.circleMarker([p.exit.wgs84[1],p.exit.wgs84[0]],{radius:5,color:'#674d35',fillColor:'#fff',fillOpacity:1}).addTo(map).bindTooltip('离开出口：'+p.exit.name)});day.legs.forEach((leg,i)=>{if(selectedMapRoute!==-1&&selectedMapRoute!==i)return;const type=legType(leg,day.date+'-'+i),parts=leg.mapParts?.[type]||(leg.geometry?.[type]?[{coordinates:leg.geometry[type],kind:type}]:[]);drawParts(map,parts,'route-'+dayIndex+'-'+i)});if(selectedMapRoute!==-1){const leg=day.legs[selectedMapRoute],type=legType(leg,day.date+'-'+selectedMapRoute),parts=leg.mapParts?.[type]||(leg.geometry?.[type]?[{coordinates:leg.geometry[type]}]:[]);positions.push(...parts.flatMap(p=>p.coordinates.map(c=>[c[1],c[0]])))}if(positions.length)map.fitBounds(positions,{padding:[45,45],maxZoom:15,animate:false});setTimeout(()=>map.invalidateSize(),50)}
 function renderWeather(){const panel=$('#weather');panel.replaceChildren(...(trip.weather?.days||[]).map(w=>el('div',{class:'weather-card'},el('div',{class:'weather-heading'},el('strong',{},w.date.slice(5).replace('-','月')+'日'),el('span',{},'日落 '+w.sunset.slice(-5))),el('div',{class:'weather-periods'},w.periods.map(p=>el('div',{},el('time',{},p.time),el('strong',{},p.temperature+'°'),el('span',{},p.weather)))))))}
 function render(){mapObservers.forEach(x=>x.disconnect());mapObservers=[];miniMaps.forEach(x=>x.remove());miniMaps=[];opened=new Set([...opened,...document.querySelectorAll('details[open][data-state]')].map(x=>typeof x==='string'?x:x.dataset.state));for(const x of document.querySelectorAll('details:not([open])[data-state]'))opened.delete(x.dataset.state);const day=trip.days[dayIndex];$('#day-title').textContent=day.legs.some((leg,i)=>routeModes.get(day.date+'-'+i)?.at)?'默认交通':'今天怎么走';$('#dates').replaceChildren(...trip.days.map((d,i)=>el('button',{'aria-pressed':i===dayIndex,onClick:()=>{dayIndex=i;selectedMapRoute=-1;render()}},el('span',{},'第'+['一','二','三','四','五','六','七'][i]+'天'),el('small',{},d.date.slice(5).replace('-','月')+'日'))));$('#transport').replaceChildren(...['transit','taxi'].map(value=>el('button',{'aria-pressed':mode===value,onClick:()=>{mode=value;userPreference=true;
 for(const [key,plan] of routeModes)if(!plan.at)routeModes.delete(key);
 render()}},labels[value])));
  $('#overview').replaceChildren(...day.legs.map((leg,i)=>el('a',{class:'route-tile',href:'#route-'+dayIndex+'-'+i},el('span',{class:'sequence'},badge(i+1),'→',badge(i+2)),el('span',{class:'route-name'},routeName(day,i,true)),deadline(day,leg,i))));const content=[place(day.stops[0],0)];day.legs.forEach((leg,i)=>{const from=day.stops[i].exit||day.stops[i],to=day.stops[i+1];content.push(el('section',{id:'route-'+dayIndex+'-'+i,class:'route-section'},el('h2',{class:'route-heading'},el('span',{class:'route-place'},badge(i+1),from.shortName||from.name),el('span',{class:'route-arrow-text'},'→'),el('span',{class:'route-place'},badge(i+2),to.shortName||to.name)),transportDetails(day,leg,i),place(to,i+1)))});$('#stops').replaceChildren(...content);$('#expand-traffic').textContent=[...document.querySelectorAll('.leg-details')].every(x=>x.open)?'收起交通':'展开交通';drawMap(day);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#stops').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'})}
 $('#title').textContent=trip.title;document.title=trip.title;$('.brand').textContent=trip.title;$('#demo').hidden=!trip.demo&&!trip.notice;$('#demo').textContent=trip.notice||(trip.demo?'示例行程 · 发布前请核验地点、预约和时间':'');const essentials=$('#essentials');essentials.replaceChildren(...(trip.essentials||[]).map(e=>el('div',{class:'essential'},el('strong',{},e.label),e.url?link(e.value,e.url):el('span',{},e.value))));renderShell();renderWeather();$('#notes-content').replaceChildren(...(trip.notes||[]).map(x=>el('p',{},x)),trip.weather?el('p',{},'天气更新：'+trip.weather.checkedAt+'；'+trip.weather.source):null,el('p',{},link('地图数据 © OpenStreetMap contributors','https://www.openstreetmap.org/copyright')),trip.budget?disclosure('费用预算','budget',el('p',{},trip.budget)):null);$('#viewer-close').onclick=()=>$('#viewer').close();$('#zoom-in').onclick=()=>{zoom=Math.min(5,zoom+.4);fitImage()};$('#zoom-out').onclick=()=>{zoom=Math.max(.6,zoom-.4);fitImage()};$('#zoom-fit').onclick=()=>{zoom=1;fitImage()};window.addEventListener('resize',()=>{if($('#viewer').open)fitImage()});$('.map-disclosure').addEventListener('toggle',()=>{if(map)map.invalidateSize()});window.addEventListener('scroll',()=>$('#back-top').hidden=scrollY<500);
 const journal=trip.journal;
 if(journal?.days?.length===trip.days.length&&trip.cover){
   document.body.classList.add('journal');
   $('.brand').replaceChildren(el('span',{class:'press-mark'},'行'),el('span',{},'旅行手记'));
   const navBar=el('nav',{class:'book-nav','aria-label':'路书索引'},linkHere('行程','#itinerary'),linkHere('天气','#weather-title'),linkHere('行李','#packing'));
   $('.masthead').insertBefore(navBar,$('.masthead .menu'));
   function linkHere(text,href){return el('a',{href},text)}
   $('#title').textContent=trip.title;
   $('.hero-copy').prepend(el('p',{class:'city-caption'},journal.city));
   $('.hero-copy').append(el('p',{class:'dates-print'},journal.dates));
   const chapters=$('#chapters');
   chapters.hidden=false;
   journal.days.forEach((item,i)=>{
     const day=trip.days[i];
     const button=el('button',{type:'button',class:'chapter',onClick:()=>{
       dayIndex=i;selectedMapRoute=-1;render();
       $('#itinerary').scrollIntoView({behavior:'instant'});
     }},el('img',{src:item.image,alt:''}),
       el('span',{class:'chapter-copy'},el('small',{},'DAY 0'+(i+1)+'　/　'+day.date.slice(5).replace('-',' 月 ')+' 日'),
       el('strong',{},item.title),el('span',{},item.places)),el('span',{class:'turn','aria-hidden':'true'},'↗'));
     chapters.append(button);
   });
   const notes=el('div',{class:'imprint'},$('#demo'),$('#cover-credit'));
   $('.hero').after(notes);
   $('.hero-start').href='#chapters';
 }
 const example=trip.rehearsal;
 if(example&&canCompare(trip.days[example.day-1]?.legs?.[example.segment-1])){
   const anchor=$('#rehearsal');
   anchor.append(el('span',{},example.title),el('b',{},'比较走法 →'));
   anchor.hidden=false;
   anchor.onclick=()=>{
     launchTrial(example.day-1,example.segment-1,example.leave);
   };
 }
 $('#decision').addEventListener('close',()=>{
   if(new URL(location.href).searchParams.has('leave'))history.replaceState(null,'',location.pathname);
 });
 render();
 if(initialView.has('leave')&&selectedMapRoute>=0&&requestedDay===dayIndex){
   launchTrial(dayIndex,selectedMapRoute,initialView.get('leave'),initialView.get('via'));
 }

})().catch(error=>{document.querySelector('#title').textContent='行程未能加载';console.error(error)});
