// A single approved soundtrack; no offline synthesis during gameplay.
export const RADIO_TRACKS=[{id:'01-night-shift',title:'Дальнобойщики',bpm:144}];
export function createRadio(button,input){
 const audio=new Audio();audio.volume=.26;audio.preload='metadata';audio.loop=true;
 let mixTime=performance.now(),custom=null,enabled=false,muted=false,active=true,touched=false,epoch=0,lastError=null;
 const trackTitle=()=>custom?'Своя запись':RADIO_TRACKS[0].title;
 function sync(){
  const token=++epoch;button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'FM 01':'РАДИО';
  button.title=trackTitle()+' · M: вкл/выкл · Shift: своя запись';
  if(enabled&&active&&!muted)audio.play().catch(e=>{if(token===epoch&&e.name!=='AbortError'){lastError=e.message;enabled=false;sync()}});else audio.pause();
 }
 function next(){sync()}
 button.onclick=e=>{touched=true;if(e.shiftKey){input.click();return}enabled=!enabled;sync()};
 const nextButton=document.getElementById('radio-next');if(nextButton)nextButton.onclick=()=>{touched=true;enabled=true;next()};
 input.onchange=()=>{const file=input.files?.[0];if(!file)return;audio.pause();if(custom)URL.revokeObjectURL(custom);custom=URL.createObjectURL(file);audio.src=custom;lastError=null;enabled=true;sync()};
 addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='KeyM'){e.preventDefault();button.click()}if(e.code==='KeyN'){e.preventDefault();touched=true;enabled=true;next()}});
 audio.addEventListener('error',()=>{lastError='Не удалось прочитать аудиофайл';enabled=false;button.setAttribute('aria-pressed','false');button.textContent='FM !';button.title=lastError});
 audio.src='./assets/music/'+RADIO_TRACKS[0].id+'.mp3';sync();
 return{next,newRun(){sync()},start(){if(!touched)enabled=true;sync()},update(value,duck=1){const now=performance.now(),dt=Math.min(.1,(now-mixTime)/1000);mixTime=now;const target=.26*Math.min(1,Math.max(.4,duck));audio.volume+=(target-audio.volume)*(1-Math.exp(-dt*(target<audio.volume?30:6)));if(active===value)return;active=value;sync()},mute(value){muted=value;sync()},get status(){return{loaded:!!audio.src,enabled,playing:!audio.paused,muted,volume:audio.volume,time:audio.currentTime,duration:audio.duration,ready:audio.readyState,index:0,title:trackTitle(),tracks:1,generating:false,loop:audio.loop,source:custom?'custom':RADIO_TRACKS[0].id,lastError}}};
}
