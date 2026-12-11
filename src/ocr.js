async function readAnswerRows(worker,canvas,w){
  const ctx=canvas.getContext('2d',{willReadFrequently:true}),width=canvas.width,height=canvas.height;
  const data=ctx.getImageData(0,0,width,height).data, lines=[];
  for(let y=0;y<height;y++){
    let ink=0;
    for(let x=Math.floor(.06*width);x<.94*width;x+=3) if(data[(y*width+x)*4]<206)ink++;
    if(ink>width*.69/3){if(!lines.length||lines.at(-1).end<y-2)lines.push({start:y,end:y});else lines.at(-1).end=y}
  }
  if(lines.length!==w.ids.length||lines.length<2)return null;
  const pitch=(lines.at(-1).start-lines[0].start)/(lines.length-1);
  if(lines.slice(1).some((line,i)=>Math.abs(line.start-lines[i].start-pitch)>pitch*.15))return null;
  const found=[];
  await worker.setParameters({tessedit_pageseg_mode:'7'});
  for(let i=0;i<lines.length;i++){
    const y=Math.max(0,Math.ceil(lines[i].start-pitch+3)),bottom=lines[i].start-3;
    const x=Math.round(width*.118),rw=Math.floor(width*.83),rh=bottom-y;
    const row=document.createElement('canvas');row.width=rw;row.height=rh;
    let rc=row.getContext('2d',{willReadFrequently:true});rc.drawImage(canvas,x,y,rw,rh,0,0,rw,rh);
    const px=rc.getImageData(0,0,rw,rh).data;let ink=0;
    for(let n=0;n<px.length;n+=4)if(px[n]<150)ink++;
    if(ink>20){
      noteScan('Чтение строки '+(i+1)+' из '+lines.length);
      const res=await worker.recognize(row);
      const value=res.data.text.trim().replace(/\n/g,' ').replace(/^(\d+)\.$/,'$1');
      if(value)found.push(String(i+1).padStart(2,'0')+'. '+value);
    }
  }
  return found.join('\n');
}
