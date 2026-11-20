'use strict';
function startPacking(trip){
if(trip.packingMode==='local')document.querySelector('#packing summary').firstChild.textContent='出发前行李清单 · 本机保存 ';
const key='travel-packing-'+trip.id,list=document.querySelector('#packing-list'),status=document.querySelector('#packing-status'),form=document.querySelector('#packing-form'),input=document.querySelector('#packing-new');
let rows=[],ready=false,busy=false,undo=null,undoTimer,polling=false,epoch=0;
const retry=document.createElement('button');retry.type='button';retry.className='source-link';retry.textContent='重新连接';retry.hidden=true;status.after(retry);retry.addEventListener('click',connect);
const undoBar=document.createElement('div');undoBar.className='packing-undo';undoBar.hidden=true;
const undoText=document.createElement('span'),undoButton=document.createElement('button');undoButton.type='button';undoButton.textContent='撤销删除';undoButton.className='source-link';undoBar.append(undoText,undoButton);list.after(undoBar);
function initialItems(){return trip.packing.map((label,i)=>({id:'item-'+i,label,checked:false}))}
function apply(data){rows=data.items;ready=true;render()}
function error(message){status.textContent=message||'同步失败，请重新连接后重试。';retry.hidden=false}
async function request(body){
 if(trip.packingMode==='local'){
  let saved=JSON.parse(localStorage.getItem(key)||'null')||initialItems();
  if(body){const item=saved.find(x=>x.id===body.id);if(body.action==='add')saved.push({id:body.id,label:body.label,checked:false});else if(body.action==='check'&&item&&!item.deleted)item.checked=body.checked;else if(body.action==='delete'&&item)item.deleted=true;else if(body.action==='restore'&&item)item.deleted=false}
  localStorage.setItem(key,JSON.stringify(saved));return {initialized:true,items:saved.filter(x=>!x.deleted)};
 }
 const response=await fetch('/api/packing/'+encodeURIComponent(trip.id),{method:body?'POST':'GET',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)});const data=await response.json();if(!response.ok)throw new Error(data.error||'共享清单暂时无法连接');return data;
}
function render(){list.replaceChildren(...rows.map(row));document.querySelector('#packing-count').textContent=rows.filter(x=>x.checked).length+' / '+rows.length;form.querySelector('button').disabled=!ready||busy;input.disabled=!ready||busy;undoButton.disabled=busy}
async function connect(){if(busy)return;busy=true;epoch++;render();status.textContent='正在读取清单…';try{let data=await request();if(!data.initialized)data=await request({action:'initialize',items:initialItems()});apply(data);status.textContent='';retry.hidden=true}catch(e){error(e.message)}finally{busy=false;render()}}
async function update(body,after){if(!ready||busy)return false;busy=true;epoch++;render();status.textContent='正在同步…';try{apply(await request(body));status.textContent='';retry.hidden=true;after?.();return true}catch(e){error(e.message);return false}finally{busy=false;render()}}
function row(item){const wrap=document.createElement('div');wrap.className='packing-row';const label=document.createElement('label');label.className='packing-item';const box=document.createElement('input');box.type='checkbox';box.checked=item.checked;box.disabled=busy;const text=document.createElement('span');text.textContent=item.label;box.addEventListener('change',()=>update({action:'check',id:item.id,checked:box.checked}));label.append(box,text);const remove=document.createElement('button');remove.type='button';remove.className='packing-delete';remove.textContent='删除';remove.disabled=busy;remove.setAttribute('aria-label','删除'+item.label);remove.addEventListener('click',()=>update({action:'delete',id:item.id},()=>{undo=item;undoText.textContent='已删除「'+item.label+'」';undoBar.hidden=false;clearTimeout(undoTimer);undoTimer=setTimeout(()=>{undoBar.hidden=true;undo=null},1000)}));wrap.append(label,remove);return wrap}
undoButton.addEventListener('click',()=>{if(!undo)return;const item=undo;clearTimeout(undoTimer);update({action:'restore',id:item.id},()=>{undo=null;undoBar.hidden=true})});
form.addEventListener('submit',async e=>{e.preventDefault();const label=input.value.trim();if(!label){input.focus();return}if(await update({action:'add',id:'custom-'+crypto.randomUUID(),label})){input.value='';input.focus()}});
async function refresh(){if(!ready||busy||polling||document.visibilityState==='hidden')return;polling=true;const version=epoch;try{const data=await request();if(version===epoch&&!busy){if(JSON.stringify(rows)!==JSON.stringify(data.items))apply(data);status.textContent='';retry.hidden=true}}catch(e){if(version===epoch)error(e.message)}finally{polling=false}}
window.addEventListener('focus',refresh);window.addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});setInterval(refresh,3000);
document.querySelectorAll('a[href="#packing"]').forEach(a=>a.addEventListener('click',()=>document.querySelector('#packing').open=true));
window.addEventListener('storage',e=>{if(e.key===key)refresh()});
render();connect();
}
if(window.travelTrip)startPacking(window.travelTrip);else window.addEventListener('trip-ready',e=>startPacking(e.detail),{once:true});
