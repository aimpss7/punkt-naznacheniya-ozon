// CC0 recorded car starter/idle/rev + recorded impact foley; synthesis only
// supports the mix and provides an explicit fallback. No game-ripped sounds.
// Research and limitations: SOUND_SOURCES.txt.
export function createGameAudio(){
 let ctx,master,analyser,engine,road,air,body,mechanical,exhaustFilter,roadFilter,airFilter,noiseBuffer,recordedBus,sampleLoop;
 let muted=false,running=false,disposed=false,previousSpeed=0,previousTime=0,load=.2,gear=1,rpm=900,shiftUntil=0,ignitionUntil=0,effects=0,pickupStep=0,lastPickup=-10,duckUntil=0;
 const last=new Map(),voices=new Set(),persistent=[],MAX_VOICES=20,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const samples={},raw={},sampleErrors=[],pending=new Map();let fetchPromise,decodePromise,sampleState='loading',recordedPlays=0;
 const files={ignition:'ignition.wav',idle:'engine-idle.wav',launch:'launch.wav',impact:'body-impact.wav',crash:'crash-foley.wav'};
 function flushPending(){for(const [kind,stamp] of pending){if(performance.now()-stamp>=2200||muted||disposed)pending.delete(kind);else if(ctx?.state==='running'){pending.delete(kind);cue(kind)}}}
 function preload(){
  if(disposed)return Promise.resolve(false);
  if(!fetchPromise)fetchPromise=Promise.all(Object.entries(files).map(async([key,file])=>{try{const response=await fetch(new URL('./assets/sfx/'+file,import.meta.url));if(!response.ok)throw Error('HTTP '+response.status);raw[key]=await response.arrayBuffer()}catch(e){sampleErrors.push(key+': '+e.message)}}));
  return fetchPromise.then(async()=>{
   if(!ctx||disposed)return false;
   if(!decodePromise)decodePromise=Promise.all(Object.entries(raw).map(async([key,bytes])=>{try{const b=await ctx.decodeAudioData(bytes.slice(0));if(!disposed)samples[key]=b}catch(e){sampleErrors.push(key+': decode '+e.message)}})).then(()=>{
    if(disposed)return false;sampleState=Object.keys(samples).length===Object.keys(files).length?'ready':'fallback';startRecordedLoop();
    flushPending();
    return sampleState==='ready';
   });return decodePromise;
  });
 }
 function startRecordedLoop(){
  if(!samples.idle||!recordedBus||sampleLoop||disposed)return;
  // 35ms crossfade at the wrap seam; no fake synthesis replaces the recording.
  const b=samples.idle,fade=Math.min(Math.floor(b.sampleRate*.035),Math.floor(b.length/8)),loop=ctx.createBuffer(b.numberOfChannels,b.length-fade,b.sampleRate);
  for(let c=0;c<b.numberOfChannels;c++){const src=b.getChannelData(c),dst=loop.getChannelData(c);dst.set(src.subarray(fade));for(let i=0;i<fade;i++){const k=i/fade;dst[dst.length-fade+i]=src[src.length-fade+i]*(1-k)+src[i]*k}}
  sampleLoop=ctx.createBufferSource();sampleLoop.buffer=loop;sampleLoop.loop=true;sampleLoop.connect(recordedBus);sampleLoop.start();persistent.push(sampleLoop);
 }
 // Fetch only: no AudioContext and no audio before the user's gesture.
 void preload();
 function smooth(p,v,t,lag=.035){if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else{const current=p.value;p.cancelScheduledValues(t);p.setValueAtTime(current,t)}p.setTargetAtTime(v,t,lag)}
 function unlock(){
  if(disposed)return;
  if(!ctx){
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   ctx=new Audio();master=ctx.createGain();master.gain.value=muted?0:.33;
   const mix=ctx.createDynamicsCompressor();mix.threshold.value=-15;mix.knee.value=12;mix.ratio.value=4;mix.attack.value=.006;mix.release.value=.15;
   analyser=ctx.createAnalyser();analyser.fftSize=512;master.connect(mix);mix.connect(analyser);analyser.connect(ctx.destination);
   noiseBuffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const samples=noiseBuffer.getChannelData(0);let seed=1947;
   for(let i=0;i<samples.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;samples[i]=seed/2147483648-1}
   const bus=()=>{const g=ctx.createGain();g.gain.value=0;g.connect(master);return g};engine=bus();road=bus();air=bus();recordedBus=bus();
   exhaustFilter=ctx.createBiquadFilter();exhaustFilter.type='lowpass';exhaustFilter.frequency.value=430;exhaustFilter.Q.value=.6;exhaustFilter.connect(engine);
   body=ctx.createOscillator();const real=new Float32Array(24),imag=new Float32Array(24);
   // Uneven firing pulse harmonics, not a naked buzzy saw wave.
   for(let i=1;i<24;i++)imag[i]=(i%2?1:.58)*Math.exp(-i*.18)/Math.pow(i,.65);
   body.setPeriodicWave(ctx.createPeriodicWave(real,imag));body.frequency.value=30;body.connect(exhaustFilter);body.start();persistent.push(body);
   mechanical=ctx.createOscillator();mechanical.type='triangle';mechanical.frequency.value=91;const mg=ctx.createGain();mg.gain.value=.15;mechanical.connect(mg);mg.connect(exhaustFilter);mechanical.start();persistent.push(mechanical);
   const loop=(filter,bus,gain)=>{const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=noiseBuffer;n.loop=true;g.gain.value=gain;n.connect(filter);filter.connect(g);g.connect(bus);n.start();persistent.push(n)};
   const combustion=ctx.createBiquadFilter();combustion.type='bandpass';combustion.frequency.value=280;combustion.Q.value=.7;loop(combustion,engine,.24);
   roadFilter=ctx.createBiquadFilter();roadFilter.type='lowpass';roadFilter.Q.value=.4;loop(roadFilter,road,1);
   airFilter=ctx.createBiquadFilter();airFilter.type='bandpass';airFilter.Q.value=.55;loop(airFilter,air,1);
  }
  if(ctx.state==='suspended')ctx.resume().then(()=>preload()).then(flushPending).catch(()=>{});else void preload().then(flushPending);
 }
 // Cap includes delayed notes. Every one-shot disconnects its whole chain.
 function voice(source,volume,duration,delay=0,{filter=null,pan=0,attack=.006,hold=false,tag='synth'}={}){
  if(!ctx||ctx.state!=='running'||muted||voices.size>=MAX_VOICES)return;
  const t=ctx.currentTime+delay,g=ctx.createGain(),nodes=[source,g];let out=source;
  if(filter){const f=ctx.createBiquadFilter();f.type=filter.type||'lowpass';f.frequency.value=filter.hz;f.Q.value=.7;source.connect(f);out=f;nodes.push(f)}
  out.connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+Math.min(attack,duration*.3));if(hold)g.gain.setValueAtTime(volume,t+Math.max(.01,duration-.06));g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);p.connect(master);nodes.push(p)}else g.connect(master);
  const item={source,nodes,tag};voices.add(item);source.onended=()=>{nodes.forEach(n=>n.disconnect());voices.delete(item)};source.start(t);source.stop(t+duration+.025);effects++;return item;
 }
 function recorded(key,volume=1,rate=1,options={}){if(!samples[key]||muted||!ctx||ctx.state!=='running'||voices.size>=MAX_VOICES)return false;const n=ctx.createBufferSource();n.buffer=samples[key];n.playbackRate.value=rate;voice(n,volume,Math.min(n.buffer.duration/rate,options.maxDuration??Infinity),0,{hold:!options.maxDuration,tag:key,filter:options.filter});recordedPlays++;return true}
 function stopTransient(tag){for(const v of voices)if(v.tag===tag&&!v.stopping){v.stopping=true;smooth(v.nodes[1].gain,0,ctx.currentTime,.009);try{v.source.stop(ctx.currentTime+.055)}catch{}}}
 function tone(f,end,duration,volume=.15,delay=0,type='sine',pan=0){
  if(!ctx||ctx.state!=='running'||muted||voices.size>=MAX_VOICES)return;
  const t=ctx.currentTime+delay,o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+duration);voice(o,volume,duration,delay,{pan});
 }
 function noise(duration,volume,hz,type='bandpass',delay=0,pan=0){if(!ctx||ctx.state!=='running'||muted||voices.size>=MAX_VOICES)return;const n=ctx.createBufferSource();n.buffer=noiseBuffer;voice(n,volume,duration,delay,{filter:{type,hz},pan,attack:.003})}
 function cue(kind){
  if(!ctx||muted||disposed)return;
  if(['ignition','launch','hit'].includes(kind)&&sampleState==='loading'){if(kind==='launch')pending.delete('ignition');pending.set(kind,performance.now());void preload();return}
  if(ctx.state!=='running')return;
  const t=ctx.currentTime,limit=kind==='pickup'?.055:['lane','left','right'].includes(kind)?.16:.09;
  if(t-(last.get(kind)??-10)<limit)return;last.set(kind,t);
  if(['hit','roof-land','land','ground-land','bump'].includes(kind))duckUntil=t+(kind==='hit'?.3:.13);
  if(kind==='ignition'){
   if(recorded('ignition',.85)){ignitionUntil=t+samples.ignition.duration*.72;return}
   noise(.15,.10,700);tone(60,105,.6,.12,0,'triangle');
  }else if(kind==='launch'){
   ignitionUntil=0;stopTransient('ignition');if(recorded('launch',.66))return;
   tone(80,220,.5,.13,0,'triangle');
  }else if(kind==='pickup'){
   if(t-lastPickup>.65)pickupStep=0;lastPickup=t;
   const n=[880,988,1175,1319,1568][Math.min(pickupStep++,4)];
   noise(.045,.07,2100);tone(n,n,.068,.13,0,'square',-.08);tone(n*1.5,n*1.5,.10,.075,.055,'triangle',.08);
  }else if(kind==='bump'){
   tone(67,31,.17,.32);noise(.085,.18,230,'lowpass');tone(46,34,.09,.10,.115,'triangle');
  }else if(kind==='hit'){
   if(samples.impact&&samples.crash){recorded('impact',.65,1,{maxDuration:.28});recorded('crash',.46,1,{maxDuration:.48});return}
   noise(.055,.39,2400);tone(118,35,.28,.35,0,'triangle');noise(.32,.25,950,'lowpass',.025);tone(450,145,.17,.07,.035,'triangle');
  }else if(kind==='flight'){
   noise(.58,.26,1400);tone(110,410,.52,.15,0,'triangle');tone(220,820,.45,.055,.08);
  }else if(kind==='roof-land'){
   recorded('impact',.50,1.35,{maxDuration:.19,filter:{type:'highpass',hz:600}});
   tone(94,42,.19,.20);noise(.11,.12,1750,'bandpass');tone(275,160,.14,.045,.035,'triangle');
  }else if(kind==='land'||kind==='ground-land'){
   recorded('impact',.31,.82,{maxDuration:.17,filter:{type:'lowpass',hz:420}});
   tone(68,30,.20,.23);noise(.12,.14,300,'lowpass');tone(43,31,.08,.06,.10,'triangle');
  }else if(['lane','left','right'].includes(kind)){
   const pan=kind==='left'?-.55:kind==='right'?.55:0;noise(.15,.15,1350,'bandpass',0,pan);tone(155,120,.09,.045,0,'triangle',pan);
  }else if(kind==='shift'){
   noise(.075,.11,800,'lowpass');tone(86,58,.07,.08,0,'triangle');
  }else if(kind==='win'){
   // Original confirmation motif, no quotation of a radio song.
   [587,880,1175].forEach((n,i)=>tone(n,n,.22,.13,i*.105,'triangle'));noise(.13,.055,3200,'highpass',.31);
  }
 }
 function update({speed=0,active=false,flying=false,laneDelta=0,surface='asphalt'}={}){
  running=!!active;if(!ctx||disposed)return;
  const t=ctx.currentTime,v=clamp(Number.isFinite(speed)?Math.abs(speed):0,0,100),dt=clamp(t-previousTime,.008,.15);
  const acceleration=previousTime&&active?(v-previousSpeed)/dt:0,targetLoad=active?clamp(.25+acceleration*.10+v*.009,.08,1):0;
  load+=(targetLoad-load)*(1-Math.exp(-dt*5));
  let next=gear;const up=[0,8,16,26,38,100],down=[0,0,6,13,22,33];
  if(!active||v<1)next=1;else if(gear<5&&v>up[gear])next++;else if(gear>1&&v<down[gear])next--;
  if(next!==gear){if(active&&previousTime&&t>shiftUntil){cue('shift');shiftUntil=t+.16}gear=next}
  const ratios=[0,3.3,2.1,1.45,1.05,.82];rpm=active?clamp(850+v*ratios[gear]*92+(flying?450:0),850,5700):850;
  const shifting=t<shiftUntil,flutter=Math.sin(t*15.1)*.45+Math.sin(t*23.7)*.25;
  smooth(body.frequency,rpm/30+flutter,t,.065);smooth(mechanical.frequency,rpm/10.1,t,.08);smooth(exhaustFilter.frequency,360+load*1050+rpm*.08,t,.08);
  const hasRecorded=!!sampleLoop;
  const fired=t>=ignitionUntil;
  const drivingMix=v<1?1:.35; // Leave ignition/idle intact; music leads while driving.
  smooth(engine.gain,active&&fired?(.12+load*.075)*drivingMix*(shifting?.40:1)*(flying?.75:1)*(hasRecorded?.13:1):0,t,active?.055:.018);
  smooth(recordedBus.gain,active&&fired&&hasRecorded?(v<1?.105:.27+load*.13)*drivingMix*(shifting?.55:1)*(flying?.70:1):0,t,active?.06:.018);
  if(sampleLoop)smooth(sampleLoop.playbackRate,clamp(.78+(rpm-850)/3200,.78,1.95),t,.09);
  // Intro/launch recordings do not run through a pause; crash tails are short.
  if(!active){stopTransient('ignition');stopTransient('launch')}
  const roadLevel=.7*Math.pow(clamp(v/38,0,1),1.25)*(surface==='gravel'?.18:.085);
  smooth(road.gain,active&&!flying?roadLevel:0,t,.055);smooth(roadFilter.frequency,surface==='gravel'?1900:550+v*22,t,.08);
  smooth(air.gain,active?(flying?.13:.017*clamp(v/35,0,1)):0,t,.08);smooth(airFilter.frequency,flying?1300+Math.sin(t*3)*180:2000,t,.1);
  // Optional additions: original caller with only speed/active/flying works.
  if(active&&!flying&&Math.abs(laneDelta)>.65&&t-(last.get('lane')??-10)>.4){last.set('lane',t);cue(laneDelta<0?'left':'right')}
  previousSpeed=v;previousTime=active?t:0;
 }
 return{unlock,cue,update,preload,get duckGain(){return !ctx?1:.52+.48*clamp((ctx.currentTime-duckUntil)/.4,0,1)},get ready(){return sampleState==='ready'},
  toggle(){unlock();muted=!muted;if(master)smooth(master.gain,muted?0:.33,ctx.currentTime,.015);return muted},
  get status(){return{initialized:!!ctx,context:ctx?.state,muted,running,frequency:body?.frequency.value,effects,gear,rpm,load,voices:voices.size,maxVoices:MAX_VOICES,layers:ctx?(sampleLoop?6:5):0,sampleState,recordedPlays,recordedLoop:!!sampleLoop,decodedSamples:Object.fromEntries(Object.entries(samples).map(([k,b])=>[k,{duration:b.duration,channels:b.numberOfChannels,sampleRate:b.sampleRate}])),sampleErrors:[...sampleErrors]}},
  level(){if(!analyser)return 0;const d=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(d);return Math.sqrt(d.reduce((s,x)=>s+x*x,0)/d.length)},
  dispose(){if(disposed)return;disposed=true;running=false;for(const v of voices){try{v.source.stop()}catch{}v.nodes.forEach(n=>n.disconnect())}voices.clear();for(const n of persistent){try{n.stop()}catch{}n.disconnect()}ctx?.close().catch(()=>{})}
 };
}
