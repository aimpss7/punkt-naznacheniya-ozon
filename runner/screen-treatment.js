// DOM remains accessible; slightly filtered console raster, not nearest pixel art.
export function createScreenTreatment(frame){
 const canvas=document.createElement('canvas');canvas.className='raster-hud';canvas.setAttribute('aria-hidden','true');frame.append(canvas);
 const ctx=canvas.getContext('2d'),grain=document.createElement('canvas');grain.width=grain.height=64;
 const gx=grain.getContext('2d'),pixels=gx.createImageData(64,64);let seed=31;
 for(let i=0;i<pixels.data.length;i+=4){seed=(seed*1664525+1013904223)>>>0;const v=seed>>>24;pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=v;pixels.data[i+3]=255}gx.putImageData(pixels,0,0);
 const noise=document.createElement('div');noise.className='screen-grain';noise.style.backgroundImage='url('+grain.toDataURL()+')';noise.setAttribute('aria-hidden','true');frame.append(noise);
 const bag=frame.querySelector('.cargo img');
 let comboText='',comboUntil=0;
 function textTree(root,f,scale){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while(node=walker.nextNode()){
   const el=node.parentElement,style=getComputedStyle(el),text=node.textContent.trim();
   if(!text||el.id==='distance'||style.display==='none'||style.visibility==='hidden'||el.closest('[hidden]')||el.closest('.title-lockup')&&frame.dataset.mode!=='title'||el.id==='title'&&frame.dataset.mode==='title')continue;
   const range=document.createRange();range.selectNodeContents(node);const box=range.getBoundingClientRect();if(box.width<2||box.height<2)continue;
   let label=style.textTransform==='uppercase'?text.toUpperCase():text;
   ctx.font=style.fontStyle+' '+style.fontWeight+' '+parseFloat(style.fontSize)*scale*(parseFloat(style.scale)||1)+'px '+style.fontFamily;
   ctx.textBaseline='top';ctx.textAlign='left';ctx.fillStyle=style.color;ctx.shadowColor='#18131d';ctx.shadowBlur=0;ctx.shadowOffsetX=.6;ctx.shadowOffsetY=1.2;
   const x=Math.round((box.left-f.left)*scale),y=Math.round((box.top-f.top)*scale);
   ctx.strokeStyle='#1b1923';ctx.lineWidth=1.5;ctx.lineJoin='round';ctx.strokeText(label,x,y,box.width*scale+1);ctx.fillText(label,x,y,box.width*scale+1);
  }
 }
 return function draw(){
  const f=frame.getBoundingClientRect(),scale=640/f.height,w=Math.round(f.width*scale);
  if(canvas.width!==w||canvas.height!==640){canvas.width=w;canvas.height=640}ctx.clearRect(0,0,w,640);ctx.globalAlpha=1;
  if(frame.dataset.mode!=='playing'){
   if(frame.dataset.mode==='title'){
    const logo=frame.querySelector('.game-logo'),r=logo.getBoundingClientRect();
    if(logo.complete&&logo.naturalWidth){ctx.shadowOffsetX=ctx.shadowOffsetY=0;ctx.drawImage(logo,(r.left-f.left)*scale,(r.top-f.top)*scale,r.width*scale,r.height*scale);}
   }
   textTree(frame.querySelector('#panel'),f,scale);return
  }
  const r=bag.getBoundingClientRect();if(bag.complete)ctx.drawImage(bag,(r.left-f.left)*scale,(r.top-f.top)*scale,r.width*scale,r.height*scale);
  for(const selector of ['header','#hud','#cue','#flight'])textTree(frame.querySelector(selector),f,scale);
  const combo=frame.querySelector('#combo'),now=performance.now();if(combo.textContent!==comboText){comboText=combo.textContent;comboUntil=now+1050}
  if(comboText&&now<comboUntil&&!frame.querySelector('#cue').textContent){ctx.globalAlpha=Math.min(1,(comboUntil-now)/250);textTree(combo,f,scale);ctx.globalAlpha=1}
  for(const heart of frame.querySelectorAll('#health span')){
   const r=heart.getBoundingClientRect(),x=(r.left-f.left)*scale,y=(r.top-f.top)*scale,style=getComputedStyle(heart);
   ctx.font=''+parseFloat(style.fontSize)*scale+'px '+style.fontFamily;ctx.textBaseline='top';ctx.fillStyle='#555167';ctx.fillText('♥',x,y);
   ctx.save();ctx.beginPath();ctx.rect(x,y,r.width*scale*Number(heart.dataset.fill??1),r.height*scale+3);ctx.clip();ctx.fillStyle='#e69bc5';ctx.fillText('♥',x,y);ctx.restore();
  }
  for(const node of frame.querySelectorAll('.pickup-label')){ctx.globalAlpha=Number(getComputedStyle(node).opacity);textTree(node,f,scale)}
  ctx.globalAlpha=1;ctx.shadowOffsetX=ctx.shadowOffsetY=0;
 };
}
