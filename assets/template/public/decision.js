import {minutes, compare, timeOf, outcome, arrivalText} from './timing.js';

export function canCompare(leg) {
  return minutes(leg?.departBy)!==null && minutes(leg?.arriveBy)!==null &&
    minutes(leg.arriveBy)>=minutes(leg.departBy);
}

export function decisionPanel({trip,dayIndex,index,state,el,labels,nav,openRoute}) {
  const day=trip.days[dayIndex], leg=day.legs[index], from=day.stops[index].exit||day.stops[index], to=day.stops[index+1];
  const modes=leg.mode==='walk'?['walk']:['transit','taxi'];
  const startName=from.shortName||from.name, endName=to.shortName||to.name;
  const dialog=document.querySelector('#decision');
  const input=el('input',{type:'text',value:state.at,id:'decision-time',required:'',maxlength:5,inputmode:'numeric','aria-label':'出发时间，24 小时制'});
  const output=el('div',{class:'results'});
  const head=el('header',{class:'decision-head'},
    el('p',{},trip.title+'　/　'+day.date.slice(5).replace('-',' 月 ')+' 日'),
    el('button',{type:'button','aria-label':'关闭时间试算',onClick:()=>dialog.close()},'×'));
  const depart=el('div',{class:'depart'},
    el('label',{for:'decision-time'},'出发时间'),
    adjust(-5), input, adjust(5),
    el('button',{type:'button',class:'reset-time',onClick:()=>{input.value=leg.departBy;state.mode=leg.mode;draw()}},'恢复 '+leg.departBy));
  function adjust(delta){
    return el('button',{type:'button',class:'adjust','aria-label':delta<0?'早 5 分钟':'晚 5 分钟',onClick:()=>{
      const m=minutes(input.value)??minutes(leg.departBy);
      input.value=timeOf(Math.max(0,Math.min(1439,m+delta)));
      draw();
    }},delta<0?'−5':'+5');
  }
  dialog.replaceChildren(head,el('h2',{id:'leg-title',tabindex:-1,autofocus:''},startName,el('span',{},' → '),endName),depart,output);
  function tableFocus(mode) {
    output.querySelector('[data-via="'+mode+'"]')?.focus({preventScroll:true});
  }
  function draw() {
    output.replaceChildren();
    state.at=input.value;
    if (minutes(state.at)===null) {
      output.append(el('p',{role:'alert'},'请输入四位时间，例如 1720。'));
      return;
    }
    const previous=index?minutes(day.legs[index-1].arriveBy):null;
    const base=previous??minutes(day.startTime);
    const earliest=base===null?null:base+(day.stops[index].minimumVisitMinutes||0);
    if(earliest!==null && minutes(state.at)<earliest){
      output.append(el('p',{role:'alert'},'按前段到达和本站停留，最早 '+timeOf(earliest)+' 才能从这里出发。'));
      return;
    }
    const selected=state.mode;
    const rows=modes.map(mode=>compare(leg,state.at,mode));
    const result=rows.find(row=>row?.mode===selected);
    const table=el('div',{class:'choice-list',role:'group','aria-label':'选择本段交通方式'});
    rows.forEach((row,i)=>{
      const mode=modes[i];
      if (!row) {
        table.append(el('p',{class:'unavailable'},labels[mode]+' · 待补齐耗时和缓冲'));
        return;
      }
      table.append(el('button',{type:'button',class:'decision-choice','data-via':mode,
        'aria-pressed':selected===mode,onClick:()=>{
          state.mode=mode;
          draw();
          tableFocus(mode);
        }},
        el('span',{class:'option-mode'},el('i',{'aria-hidden':'true'}),labels[mode]),
        el('span',{class:'option-arrival'},arrivalText(row)),
        el('span',{class:'option-cost'},row.ride+' 分钟'+(row.latest>=0?' · 建议 '+timeOf(row.latest)+' 前走':'')),
        el('span',{class:row.spare<0?'risk':'ok'},outcome(row))));
    });
    if(!result) {
      output.append(table,el('p',{role:'status'},'请选择有查询记录的方式，或补齐这段路的时间数据。'));
      return;
    }
    const chosen=labels[selected], eta=arrivalText(result);
    const target=leg.arriveBy;
    const hint=rows.find(r=>r && r.margin>=0 && r.mode!==selected);
    const reason=result.margin<0
      ? (hint?'换成'+labels[hint.mode]+'还能赶上。'+(hint.spare<0?outcome(hint)+'。':''):'请和同伴重新约时间。')
      : result.margin===0?'正好赶上。':'提前 '+result.margin+' 分钟到。';
    const advice=result.margin>=0&&result.spare<0&&hint?.spare>=0?labels[hint.mode]+'能留足缓冲。':'';
    const verdict=el('div',{class:'verdict',role:'status'},
      el('strong',{},reason),el('span',{},advice));
    const text=day.date.slice(5).replace('-',' 月 ')+' 日，'+state.at+' 从'+startName+'出发，'+
      (selected==='transit'?'乘公共交通':chosen)+'去'+endName+'。预计 '+eta+' 到，'+
      (result.margin<0?'比约好的 '+target+' 晚 '+(-result.margin)+' 分钟，请确认新的会合时间。':
      '咱们 '+target+' 见。');
    const status=el('p',{class:'copy-status',role:'status'});
    const share=new URL(location.pathname,location.origin);
    share.search=new URLSearchParams({day:dayIndex+1,segment:index+1,leave:state.at,via:selected});
    share.hash='decision';
    const local=['127.0.0.1','localhost','[::1]'].includes(location.hostname);
    const copyText=local?text:text+'\n'+share.href;
    const copy=el('button',{type:'button',class:'send',onClick:async()=>{
      try {
        await navigator.clipboard.writeText(copyText);
        status.textContent=local?'已复制通知文字。':'已复制通知和本段链接。';
      } catch {
        const field=el('textarea',{'aria-label':'可手动复制的通知',readonly:''});
        field.value=copyText;status.replaceChildren('请复制以下内容',field);field.focus();field.select();
      }
    }},local?'复制通知':'复制通知和链接');
    const contact=el('details',{class:'handoff'},
      el('summary',{},result.margin<0?'通知同伴改约':'发给同行的人'),
      el('p',{class:'decision-copy'},text),copy,status);
    const actions=el('div',{class:'group-actions'},
      el('button',{type:'button',onClick:()=>{dialog.close();openRoute()}},'更新并查看地图'),
      nav(from,to,selected,'打开高德 ↗'));
    const checked=String(leg.estimates[selected].checkedAt).slice(0,10);
    const deadline=el('div',{class:'target'},el('span',{},'预计到达'),el('span',{},target+' 前到 · 预留 '+result.buffer+' 分钟'));
    output.append(deadline,table,verdict,actions,contact,el('small',{class:'estimate-note'},
      '路程用时查于 '+checked+(selected==='taxi'?' · 车费与接驾点请在高德确认':'')));
  }
  input.addEventListener('focus',()=>input.select());
  input.addEventListener('input',()=>{
    if(/^\d{4}$/.test(input.value)) input.value=input.value.slice(0,2)+':'+input.value.slice(-2);
    draw();
  });
  draw();
}
