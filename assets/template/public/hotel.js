'use strict';
(()=>{
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
 function init(config){
  const dialog=make('dialog',null,'hotel-dialog'),head=make('div',null,'hotel-heading'),title=make('h2','酒店'),close=make('button','×');close.setAttribute('aria-label','关闭酒店菜单');close.onclick=()=>dialog.close();head.append(title,close);dialog.append(head);document.body.append(dialog);let map;
  const content=make('div',null,'hotel-content');dialog.append(content);const hotels=config.hotels||[];
  if(!hotels.length)content.append(make('p','酒店待填写','hotel-empty'));
  for(const h of hotels){const card=make('article',null,'hotel-card'),name=make('h3',h.name),address=make('p',h.address),actions=make('div',null,'hotel-actions'),status=make('p',null,'hotel-status');status.setAttribute('role','status');let timer;
   const copy=(label,value)=>{const button=make('button',label);button.onclick=async()=>{clearTimeout(timer);try{await navigator.clipboard.writeText(value);status.replaceChildren(document.createTextNode('已复制'));timer=setTimeout(()=>status.replaceChildren(),1500)}catch{status.replaceChildren(document.createTextNode('请长按或选中复制：'));const field=make('input');field.value=value;field.readOnly=true;field.setAttribute('aria-label','待复制的酒店信息');status.append(field);field.select()}};return button};
   actions.append(copy('复制店名',h.name),copy('复制店名和地址',h.name+' · '+h.address));
   if(h.gcj02){const a=make('a','高德查看位置');a.href='https://uri.amap.com/marker?'+new URLSearchParams({position:h.gcj02.join(','),name:h.name,src:'travel-site-kit',coordinate:'gaode',callnative:'1'});a.target='_blank';a.rel='noopener noreferrer';actions.append(a)}
   card.append(name,address,actions,status);if(h.wgs84||h.gcj02){const holder=make('div',null,'hotel-map');holder.setAttribute('aria-label',h.name+'地图位置');card.append(holder);card._mapHolder=holder;card._hotel=h}content.append(card);
  }
  function open(){document.querySelectorAll('.menu[open],.site-menu[open],.mobile-menu[open]').forEach(x=>x.open=false);dialog.showModal();requestAnimationFrame(()=>{for(const card of content.children){if(!card._mapHolder||card._map)continue;const h=card._hotel,coord=config.map?.coordinateSystem==='GCJ02'?h.gcj02:h.wgs84;if(!coord)continue;const m=L.map(card._mapHolder,{scrollWheelZoom:false}).setView([coord[1],coord[0]],17);L.tileLayer(config.map.tileUrl,{attribution:config.map.attribution,maxZoom:19}).addTo(m);L.marker([coord[1],coord[0]],{icon:L.divIcon({className:"hotel-pin",html:"<span>宿</span>",iconSize:[36,36],iconAnchor:[18,18]})}).addTo(m).bindPopup(make('strong',h.name)).openPopup();card._map=m}for(const card of content.children)card._map?.invalidateSize()})}
  document.querySelectorAll('[data-hotel-menu]').forEach(button=>button.addEventListener('click',open));
 }
 const inline=document.getElementById('hotel-data');if(inline)init(JSON.parse(inline.textContent));else if(window.travelTrip)init(window.travelTrip);else window.addEventListener('trip-ready',e=>init(e.detail),{once:true});
})();
