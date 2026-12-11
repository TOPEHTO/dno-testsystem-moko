function startTimer(){const w=active();if(!w||w.done||w.started)return;confirmAction('Включить таймер?','60 минут на работу. Через 20 и 40 минут начнутся пятиминутные перерывы. По истечении времени ответы сохранятся в журнале.',()=>{w.started=Date.now();save();render()})}
function clockPhase(start,now=Date.now()){
  let sec=Math.max(0,Math.floor((now-start)/1000));
  for(const [duration,rest] of [[1200,false],[300,true],[1200,false],[300,true],[1200,false]]){
    if(sec<duration)return {rest,remaining:duration-sec};sec-=duration;
  }
  return {ended:true};
}
function timeBox(w){if(!w.started)return button('Таймер на 60 минут','startTimer()');let phase=clockPhase(w.started);return '<span id="timeBox" class="chip" data-rest="'+!!phase.rest+'"></span>'}
function tick(){let changed=false;for(let w of state.works)if(!w.done&&w.started&&clockPhase(w.started).ended){w.done=true;changed=true}
  if(changed){save();render();notify('Время работы истекло. Ответы сохранены в журнале.')}
  let w=active(),box=$('timeBox');if(!box||!w?.started)return;
  let phase=clockPhase(w.started);if(String(!!phase.rest)!==box.dataset.rest){render();return tick()}
  let m=Math.floor(phase.remaining/60),s=phase.remaining%60;box.textContent=(phase.rest?'Перерыв · ':'До конца этапа · ')+m+':'+String(s).padStart(2,'0');
}
setInterval(tick,500);
function specification(){let g=state.grade,a=document.createElement('a');a.href=blobAsset('spec'+g,'application/pdf');a.download='МОКО-'+g+'-описание-2026.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
