// One audio context for the room, the tape mechanism and the volume keys.
let ctx, output
let deckVolume = .7
let filmSource
let waltz, roomPlayer, wantsMusic = false
const AudioEngine=window.AudioContext || window.webkitAudioContext
let roomAudio, fadeFrame
let transport, transportAudio, musicLevel=.48
function prepareTransport(){
  if(transport || transportAudio)return
  if(!AudioEngine){
    transportAudio=new Audio('assets/deck.mp3')
    transportAudio.preload='auto'
    return
  }
  const script=document.createElement('script')
  script.src='assets/deck.js'
  transport=new Promise((resolve,reject)=>{
    window.decodeTransport=data=>resolve(ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer))
    script.onerror=reject
    document.head.append(script)
  }).then(buffer=>{transport=buffer},()=>{transport=null})
    .finally(()=>{delete window.decodeTransport;script.remove()})
}
function playTransport(){
  if(transportAudio){
    transportAudio.volume=deckVolume
    transportAudio.currentTime=0
    transportAudio.play().catch(()=>{})
    return true
  }
  if(!transport?.duration)return false
  const source=ctx.createBufferSource()
  source.buffer=transport
  source.connect(output)
  source.onended=()=>source.disconnect()
  source.start()
  return true
}
// Some embedded browsers play MP3 but do not expose Web Audio.
if (!AudioEngine) {
  roomAudio=new Audio()
  roomAudio.loop=true
  roomAudio.preload='auto'
  roomAudio.src='assets/winter-waltz.mp3'
}
function syncMediaMusic(){
  cancelAnimationFrame(fadeFrame)
  if(document.hidden){roomAudio.pause();return}
  if(wantsMusic){
    roomAudio.volume=deckVolume*musicLevel
    roomAudio.muted=!deckVolume
    if(roomAudio.src && roomAudio.paused) roomAudio.play().catch(()=>{})
  }else if(!roomAudio.paused){
    const start=performance.now(),level=roomAudio.volume
    function fade(now){
      const t=Math.max(0,Math.min(1,(now-start)/400))
      roomAudio.volume=level*(1-t)
      if(t<1)fadeFrame=requestAnimationFrame(fade)
      else roomAudio.pause()
    }
    fadeFrame=requestAnimationFrame(fade)
  }
}
function wakeAudio(){
  if (!ctx) {
    ctx = new AudioEngine()
    output = ctx.createGain()
    output.gain.value = deckVolume
    output.connect(ctx.destination)
  }
  if (ctx.state !== 'running') ctx.resume().catch(()=>{})
}
function syncRoomAudio(){
  if (roomAudio) return syncMediaMusic()
  if (!ctx) return
  const now = ctx.currentTime
  if (!wantsMusic || document.hidden) {
    if (!roomPlayer) return
    const {source,gain} = roomPlayer
    roomPlayer = null
    const duration = document.hidden ? .025 : .4
    const current = gain.gain.value
    gain.gain.cancelScheduledValues(now)
    gain.gain.setValueAtTime(current,now)
    gain.gain.linearRampToValueAtTime(0,now+duration)
    source.stop(now+duration+.01)
    return
  }
  if(roomPlayer) {
    roomPlayer.gain.gain.setTargetAtTime(musicLevel,now,musicLevel < .3 ? .05 : .26)
    return
  }
  if(!waltz){
    // A local script also works from file://.
    const script = document.createElement('script')
    script.src = 'assets/winter-waltz.js'
    waltz = new Promise((resolve,reject)=>{
      window.decodeWaltz = data=>resolve(ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer))
      script.onerror = reject
      document.head.append(script)
    }).finally(()=>{delete window.decodeWaltz;script.remove()})
  }
  waltz.then(buffer=>{
    if (!wantsMusic || roomPlayer || document.hidden) return
    const source=ctx.createBufferSource(), gain=ctx.createGain()
    source.buffer=buffer
    source.loop=true
    gain.gain.setValueAtTime(0,ctx.currentTime)
    gain.gain.linearRampToValueAtTime(musicLevel,ctx.currentTime+.48)
    source.connect(gain).connect(output)
    source.onended=()=>{source.disconnect();gain.disconnect()}
    source.start()
    roomPlayer={source,gain}
  }).catch(()=>{waltz=null})
}
window.setRoomMusic = function(state){
  try{
    if(AudioEngine) wakeAudio()
    if(state==='room'||state==='near')prepareTransport()
    musicLevel=state === 'loading' ? .105 : .48
    wantsMusic = state!=='playing' && state!=='standby'
    syncRoomAudio()
  }catch{}
}
// Attempt playback on page load. When autoplay is denied, unlock on the
// first real gesture, even if it happens outside the approach marker.
const unlockEvents=['pointerdown','pointerup','touchend','keydown','click']
function unlockRoom(){
  if(!wantsMusic || document.hidden)return
  if(ctx?.state!=='running' && (!roomAudio || roomAudio.paused)){
    if(AudioEngine) wakeAudio()
    syncRoomAudio()
  }
  if(ctx?.state==='running' || (roomAudio && !roomAudio.paused)){
    unlockEvents.forEach(name=>document.removeEventListener(name,unlockRoom,true))
  }
}
unlockEvents.forEach(name=>document.addEventListener(name,unlockRoom,{capture:true,passive:true}))
document.addEventListener('visibilitychange',syncRoomAudio)
window.addEventListener('pagehide',()=>{wantsMusic=false;syncRoomAudio()})
window.addEventListener('pageshow',e=>{
  if(e.persisted)setRoomMusic(document.body.hasAttribute('data-standby') ? 'standby' : document.body.dataset.state)
})
window.setDeckVolume = function(video, level) {
  deckVolume = level
  if(transportAudio) transportAudio.volume=level
  if (roomAudio && wantsMusic) syncMediaMusic()
  if (output) output.gain.setTargetAtTime(level, ctx.currentTime, .01)
  if (filmSource) return
  video.volume = level
  // Some mobile browsers only support volume control through Web Audio.
  if (Math.abs(video.volume - level) > .001 && output) {
    try {
      filmSource = ctx.createMediaElementSource(video)
      filmSource.connect(output)
      video.volume = 1
    } catch {
      video.muted = level === 0
    }
  }
}
window.vhsSound = function(kind) {
  if (!deckVolume) return
  try {
    if(kind==='insert' && playTransport())return
    if(!AudioEngine)return
    wakeAudio()
    let t = ctx.currentTime
function noise(when,len,volume,band,decay=1){let sr=ctx.sampleRate,b=ctx.createBuffer(1,Math.floor(sr*len),sr),a=b.getChannelData(0);for(let i=0;i<a.length;i++){let p=i/a.length;a[i]=(Math.random()*2-1)*Math.pow(1-p,decay)}let ns=ctx.createBufferSource();ns.buffer=b;let f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=band;f.Q.value=.7;let g=ctx.createGain();g.gain.setValueAtTime(volume,when);g.gain.exponentialRampToValueAtTime(.0001,when+len);ns.connect(f);f.connect(g);g.connect(output);ns.start(when);}
function motor(when,len){noise(when,len,.095,380,.45);let o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(82,when);o.frequency.exponentialRampToValueAtTime(145,when+.15);o.frequency.exponentialRampToValueAtTime(88,when+len);g.gain.setValueAtTime(.0001,when);g.gain.linearRampToValueAtTime(.036,when+.05);g.gain.exponentialRampToValueAtTime(.0001,when+len);o.connect(g);g.connect(output);o.start(when);o.stop(when+len)}
if(kind==='key'){
  noise(t,.09,.19,1250,2)
  noise(t+.033,.1,.13,420,2)
} else if(kind==='select'){
  noise(t,.045,.18,1650,2)
  noise(t+.04,.05,.1,640,2)
} else if(kind==='play'){
  noise(t,.07,.29,650,2)
  motor(t+.02,.65)
  noise(t+.08,.62,.08,3400,.5)
  noise(t+.26,.12,.17,530,2)
} else if(kind==='wind'){
  motor(t,.52)
  noise(t,.48,.13,2050,.45)
  noise(t+.4,.09,.19,620,2)
} else if(kind==='insert'){
  noise(t,.1,.31,870,2)
  motor(t+.025,.55)
  noise(t+.44,.11,.32,510,2)
  noise(t+.5,.4,.09,3900,.5)
  motor(t+.51,.39)
  noise(t+.87,.08,.17,820,2)
} else {
  noise(t,.07,.17,700,3)
  motor(t+.06,.4)
  noise(t+.49,.08,.19,900,2)
}
}catch(e){console.warn('VHS sound unavailable',e)}};






