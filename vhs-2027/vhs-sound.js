// Original, non-musical mechanical foley synthesized at the user's gesture. No external audio or tracks.
let ctx, output
let deckVolume = .7
let filmSource
window.setDeckVolume = function(video, level) {
  deckVolume = level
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
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
      output = ctx.createGain()
      output.gain.value = deckVolume
      output.connect(ctx.destination)
    }
    ctx.resume()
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






