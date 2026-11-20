const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
async function snapshot(db,list){const initialized=await db.prepare('SELECT id FROM packing_lists WHERE id=?').bind(list).first();const {results}=await db.prepare('SELECT id,label,checked FROM packing_items WHERE list_id=? AND deleted=0 ORDER BY position,id').bind(list).all();return {initialized:Boolean(initialized),items:results.map(x=>({...x,checked:Boolean(x.checked)}))}}
export async function packing(request,db,list){
 if(request.method==='GET')return json(await snapshot(db,list));if(request.method!=='POST')return json({error:'不支持此操作'},405);
 let data;try{data=await request.json()}catch{return json({error:'无法读取清单'},400)}
 if(data.action==='initialize'){
  const rows=Array.isArray(data.items)?data.items:[];
  const statements=rows.map((x,i)=>{if(typeof x.id!=='string'||typeof x.label!=='string'||!x.label.trim()||x.label.length>200)throw new Error('物品格式无效');return db.prepare('INSERT OR IGNORE INTO packing_items (list_id,id,label,checked,deleted,position) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM packing_lists WHERE id=?)').bind(list,x.id,x.label,x.checked?1:0,0,i,list)});
  statements.push(db.prepare('INSERT OR IGNORE INTO packing_lists (id) VALUES (?)').bind(list));await db.batch(statements);
 }else{
  if(!(await db.prepare('SELECT id FROM packing_lists WHERE id=?').bind(list).first()))return json({error:'请重新连接清单'},409);
  if(typeof data.id!=='string')return json({error:'物品编号无效'},400);
  if(data.action==='add'){
   if(typeof data.label!=='string'||!data.label.trim()||data.label.length>200)return json({error:'物品名称须为1—200字'},400);
   await db.prepare('INSERT OR IGNORE INTO packing_items (list_id,id,label,position) SELECT ?,?,?,COALESCE(MAX(position),-1)+1 FROM packing_items WHERE list_id=?').bind(list,data.id,data.label.trim(),list).run();
  }else if(data.action==='check')await db.prepare('UPDATE packing_items SET checked=? WHERE list_id=? AND id=? AND deleted=0').bind(data.checked?1:0,list,data.id).run();
  else if(data.action==='delete')await db.prepare('UPDATE packing_items SET deleted=1 WHERE list_id=? AND id=?').bind(list,data.id).run();
  else if(data.action==='restore')await db.prepare('UPDATE packing_items SET deleted=0 WHERE list_id=? AND id=?').bind(list,data.id).run();
  else return json({error:'未知操作'},400);
 }
 return json(await snapshot(db,list));
}
export default {async fetch(request,env){const url=new URL(request.url),match=url.pathname.match(/^\/api\/packing\/([a-zA-Z0-9-]+)$/);if(match){try{return await packing(request,env.DB,match[1])}catch(e){console.error(e);return json({error:'共享清单连接失败，请重试'},503)}}const response=await env.ASSETS.fetch(request);if(url.pathname==='/'||/\.(html|js|css|json)$/.test(url.pathname)){const headers=new Headers(response.headers);headers.set('Cache-Control','no-store');return new Response(response.body,{status:response.status,statusText:response.statusText,headers})}return response}};
