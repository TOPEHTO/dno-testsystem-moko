function renderDiagram(graph){
  const {width:w,height:h,x,y,west,north,horizontalFirst}=graph;
  return '<div class="exam-figures">'+[false,true].map(target=>{
    const cols=w+2,rows=h+2,cells=[];
    for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){
      const inside=i>=0&&i<w&&j>=0&&j<h,wall=[];
      if(inside){if(!i)wall.push('left');if(i===w-1)wall.push('right');if(!j)wall.push('top');if(j===h-1)wall.push('bottom')}
      const fill=inside&&target&&(horizontalFirst?j===(north?0:h-1):i===(west?0:w-1));
      cells.push('<span class="'+wall.map(d=>'wall-'+d).join(' ')+(fill?' painted':'')+'">'+(!target&&i===x&&j===y?'◇':'')+'</span>');
    }
    return '<figure><div role="img" aria-label="'+(target?'Требуется закрасить внутренний ряд вдоль '+(horizontalFirst?(north?'верхней':'нижней'):(west?'левой':'правой'))+' стены':'Начальное положение Робота внутри прямоугольника')+'" class="robot-map" style="grid-template-columns:repeat('+cols+',1fr);aspect-ratio:'+cols+'/'+rows+'">'+cells.join('')+'</div><figcaption>Рисунок '+(target?2:1)+'</figcaption></figure>';
  }).join('')+'</div>';
}
function renderBlock([kind,a,b]){
  switch(kind){
    case 'p':return '<p>'+esc(a)+'</p>';
    case 'ask':return '<p class="exam-ask">'+esc(a)+'</p>';
    case 'formula':return '<p class="exam-formula">'+esc(a)+'</p>';
    case 'ref':return '<div class="exam-ref">'+esc(a)+'</div>';
    case 'lines':return '<div class="exam-lines">'+a.map(esc).join('<br>')+'</div>';
    case 'archive':return '<img class="qimg" src="data:image/webp;base64,'+bank[a].img+'" alt="Образец страницы текстового редактора с линейками и положением абзаца">';
    case 'choices':return '<ol class="exam-choices">'+a.map((s,i)=>'<li><b>'+ (i+1) +'</b>'+esc(s)+'</li>').join('')+'</ol>';
    case 'table':return '<div class="exam-tablewrap"><table class="exam-table"><thead><tr>'+a.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+b.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    case 'code':return '<div class="exam-code '+(a.length===1?'single':'')+'">'+a.map((name,i)=>'<div><strong>'+esc(name)+'</strong><pre>'+esc(b[i])+'</pre></div>').join('')+'</div>';
    case 'robot':return renderDiagram(a);
  }
}
function generated(g,n){return {g,n,...(g===7?gradeSeven(n):gradeEight(n))}}
