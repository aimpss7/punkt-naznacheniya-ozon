const get = id => document.getElementById(id)
const tape = get('tape')
const solid = tape.querySelector('.tape-solid')
const shadow = tape.querySelector('.tape-shadow')
const slot = get('slot')
const crt = get('screen')
const video = get('film')
const lightTape='./tape-mobile.mp4?v=waltz1'
const masterTape='./full.mp4?v=hi8-30-waltz1'
const connection=navigator.connection
const lightPlayer=/(?:^#|&)tgWebAppVersion=/.test(location.hash) ||
  matchMedia('(pointer:coarse), (max-width:760px)').matches ||
  connection?.saveData || (connection?.downlink>0 && connection.downlink<2.5)
document.documentElement.classList.toggle('light-player',!!lightPlayer)
function prepareTape(){
  if(video.hasAttribute('src'))return
  // Use the same media element throughout. The VCR animation doubles as buffer time.
  video.preload='auto'
  video.src=lightPlayer ? lightTape : masterTape
}
function recoverTape(){
  if(video.getAttribute('src')!==lightTape)return false
  const resumeAt=video.currentTime || (chapter ? chapter[0]/24 : 0)
  const resume=state==='playing' && !document.hidden && !document.body.hasAttribute('data-paused')
  video.src=masterTape
  if(state==='playing'){
    video.currentTime=resumeAt
    if(resume)play()
  }
  return true
}

const level = get('level')
let volume = 70, lastAudible = 70
let levelTimer
function changeVolume(step) {
  volume = Math.min(100, Math.max(0, volume + step))
  if(volume)lastAudible=volume
  get('mute').setAttribute('aria-pressed',String(!volume))
  get('mute').setAttribute('aria-label',volume?'Выключить звук':'Включить звук')
  setDeckVolume(video, volume / 100)
  level.querySelector('b').textContent = volume
  level.style.setProperty('--volume',volume + '%')
  level.hidden = false
  clearTimeout(levelTimer)
  levelTimer = setTimeout(() => level.hidden = true, 1200)
  vhsSound('key')
}
get('quieter').onclick = () => changeVolume(-10)
get('louder').onclick = () => changeVolume(10)
get('mute').onclick = () => changeVolume(volume ? -volume : lastAudible)
const world = document.querySelector('.world')
const stage = document.querySelector('main')
// The light sockets are measured in the room photograph's 1024 × 1536 frame.
const bulbs = [
  [240,260,'green'],[348,290],[420,292,'blue'],[414,359],[502,333],
  [560,393,'blue'],[581,302],[613,332],[656,373],[682,285,'blue'],[814,338,'white'],
  [841,396],[844,487],[829,595],[1014,406,'blue'],
  [104,404],[38,523],[46,574],[80,624],[175,608],[178,721,'blue'],
  [153,742,'blue'],[210,734],[132,763,'white'],[245,789],[216,841],
  [173,872,'green'],[69,861],[174,928],[137,956,'blue'],[121,967,'blue'],[48,1012],[160,1079,'blue']
]
const lights=document.querySelector('.lights')
for(const [i,[x,y,color='pink']] of bulbs.entries()){
  const lamp=document.createElement('i')
  lamp.className=color
  lamp.style.left=x/1024*100+'%'
  lamp.style.top=y/1536*100+'%'
  lamp.style.setProperty('--delay',-(i%4)*.84+'s')
  lights.append(lamp)
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
let state, drag, motion, progress = 0, offset = 0
const menu = get('index')
let noiseFrame, osdTimer, lockTimer, endTimer
let selected = 0
const titles = [get('recording'),get('sasha')]
const personalStart = Number(video.dataset.personal || 0)
const save = get('save')
titles[1].hidden = !personalStart
function highlight(index) {
  selected = index
  titles.forEach((item,i) => item.setAttribute('aria-pressed',String(i === index)))
}
function navigate() {
  if (!personalStart) return
  vhsSound('select')
  highlight(1-selected)
}
function showCard(force=false) {
  if (state !== 'playing' || (!force && !video.ended)) return
  clearTimeout(limitTimer)
  chapter=null
  video.pause()
  resetSignal()
  vhsSound('stop')
  render('card')
  warmBook()
  measure()
  pose(1)
  move(.765, reduced ? 1 : 560)
}

get('up').onclick = get('down').onclick = navigate
get('recording').onclick = startFilm
get('sasha').onclick = () => startFilm(personalStart)

// Word boundaries follow the vocal track in full.mp4.
const lines = [
  {
    "text": "В лесу родился\nнаш Захар",
    "beats": [
      38.4333,
      38.5633,
      39.6133,
      40.6533,
      41.0833,
      42.1533
    ]
  },
  {
    "text": "В лесу он\nжил и рос",
    "beats": [
      42.4233,
      42.5533,
      43.5733,
      44.2133,
      44.7433,
      45.2633,
      45.8933
    ]
  },
  {
    "text": "На утренник он\nцелый воз",
    "beats": [
      46.2733,
      46.6733,
      47.8133,
      48.2333,
      49.0733,
      49.7933
    ]
  },
  {
    "text": "Морковок нам\nпривёз",
    "beats": [
      50.0933,
      51.2533,
      51.6833,
      52.8833
    ]
  }
]
const lyrics = get('lyrics')
let currentLine, captionTimer, words = []
function drawLyrics() {
  clearTimeout(captionTimer)
  const time = video.currentTime
  if (time < lines[0].beats[0] || time >= 52.9583) {
    if (currentLine) { lyrics.replaceChildren(); currentLine = null; words = [] }
    if (time < lines[0].beats[0] && !video.paused && state === 'playing') {
      captionTimer = setTimeout(drawLyrics, Math.max(50, (lines[0].beats[0] - video.currentTime) * 1000 / video.playbackRate))
    }
    return
  }
  const line = lines.find((item,i) => !lines[i+1] || time < lines[i+1].beats[0])
  if (line !== currentLine) {
    currentLine = line
    lyrics.replaceChildren()
    for (const token of line.text.split(/( |\n)/)) {
      if (token === '\n') lyrics.append(document.createElement('br'))
      else if (token === ' ') lyrics.append(' ')
      else {
        const word = document.createElement('span')
        word.textContent = word.dataset.word = token
        lyrics.append(word)
      }
    }
    words = lyrics.querySelectorAll('span')
  }
  const beats = line.beats
  words.forEach((word,index) => {
    const fraction = (time - beats[index]) / (beats[index+1] - beats[index])
    const remaining = Math.min(1,Math.max(0,1-fraction))
    const value = Math.round(remaining*100) + '%'
    if (word.style.getPropertyValue('--remaining') !== value) word.style.setProperty('--remaining',value)
  })
  if (!video.paused && state === 'playing') captionTimer = setTimeout(drawLyrics, 40)
}
video.addEventListener('seeked',drawLyrics)
video.addEventListener('playing',drawLyrics)
video.addEventListener('ratechange',drawLyrics)
video.addEventListener('waiting',() => clearTimeout(captionTimer))
document.addEventListener('visibilitychange',() => {
  if (document.hidden && !video.paused) video.pause()
})

function updateCounter() {
  const seconds = Math.floor(video.currentTime || 0)
  if(state==='playing' && video.duration-seconds<4 && video.buffered.length && video.buffered.end(video.buffered.length-1)>=video.duration-.1) warmBook()
  get('counter').textContent = '0:' + String(Math.floor(seconds / 60)).padStart(2,'0') + ':' + String(seconds%60).padStart(2,'0')
}
video.ontimeupdate = updateCounter
function displayMode(label, duration) {
  clearTimeout(osdTimer)
  get('mode').textContent = label
  updateCounter()
  get('osd').hidden = false
  if (duration) osdTimer = setTimeout(() => get('osd').hidden = true, duration)
}

function resetSignal() {
  clearTimeout(captionTimer)
  clearTimeout(osdTimer)
  clearTimeout(lockTimer)
  clearTimeout(endTimer)
  cancelAnimationFrame(noiseFrame)
  get('snow').style.opacity = 0
  get('osd').hidden = true
  crt.classList.remove('locking','running')
}

function render(next, message = '') {
  state = document.body.dataset.state = next
  if(state!=='card' && get('book').open)get('book').close()
  window.setRoomMusic?.(state)
  const loaded = ['ready','playing','card'].includes(state)
  get('message').textContent = message
  get('walk').hidden = get('approach').hidden = state !== 'room'
  get('action').hidden = state !== 'near'
  get('action').textContent = 'Взять кассету'
  tape.hidden = loaded && state !== 'card'
  tape.disabled = state === 'loading' || state === 'card'
  tape.setAttribute('aria-label',state === 'room' ? 'Подойти к кассете' : 'Взять кассету')
  document.body.toggleAttribute('data-shelf',state==='room'||state==='near')
  get('keepsake').hidden = state !== 'card'
  save.hidden = state !== 'card'
  get('controls').hidden = !loaded || state === 'card'
  menu.hidden = state !== 'ready'
  get('up').hidden = get('down').hidden = menu.hidden || !personalStart
  get('controls').classList.toggle('choices',personalStart>0 && !menu.hidden)
  get('rewind').disabled = get('stop').disabled = state!=='playing'
  get('pause').classList.remove('active')
  get('pause').textContent = state === 'ready' ? (personalStart ? 'Выбрать' : 'Смотреть') : 'Повторить'
  if (state === 'ready') highlight(0)
  crt.classList.toggle('on', loaded && state !== 'card')
}

function frameRoom() {
  const width = stage.clientWidth
  const height = stage.clientHeight
  const wide = width > height
  const distant = Math.min(height * (wide ? 1.015 : .905), Math.max(width * 1.04, height * .679))
  const close = Math.max(distant, Math.min(width * 2.08, height * (wide ? 1.405 : 1.12)))
  const viewing = Math.max(close, Math.min(width * (wide ? 1.76 : 2.32), height * (wide ? 2.20 : 1.22)))
  world.style.setProperty('--view',viewing/close)
  world.style.setProperty('--view-height', (wide ? height * .336 + viewing * .137 : height * .40 + viewing * .136)+'px')
  // Keep the bottom of the photograph below the viewport during the camera sway.
  world.style.setProperty('--floor-limit', (height * 1.01 - close * .69) + 'px')
  world.style.width = close + 'px'
  world.style.setProperty('--far', distant / close)
  // Keep the spot on the parquet, including when a short viewport crops the rug.
  world.style.setProperty('--room-top', Math.min(height*.5,height*.89-distant*.498)+'px')
}
new ResizeObserver(frameRoom).observe(document.querySelector('main'))
frameRoom()
// The first frame has its own complete set of small, embedded textures.
// Never paint a partially streamed image, even on a stalled connection.
async function showRoom(){
  const images=[...world.querySelectorAll('img[data-detail]')]
  await Promise.allSettled(images.map(img=>img.decode()))
  requestAnimationFrame(()=>{
    world.classList.add('framed')
    window.dispatchEvent(new Event('matinee:framed'))
    requestAnimationFrame(()=>{
      for(const img of images) if(!tape.contains(img)) sharpen(img)
      sharpenSurface('tv')
    })
  })
}
function sharpen(img){
  if(img.dataset.detail)loadDetail(img.dataset.detail,full=>{img.src=full.src})
}
function sharpenSurface(key){
  if(world.dataset[key])loadDetail(world.dataset[key],full=>{
    world.style.setProperty('--'+key+'-art','url("'+full.src+'")')
  })
}
async function loadDetail(path,apply){
  const full=new Image()
  full.fetchPriority='low'
  full.src=path
  try {await full.decode();apply(full)} catch { /* Keep the complete preview. */ }
}
showRoom()

// The button's layout box stays in the hand position. Shelf, hand and
// loading poses only transform it. Camera zoom affects all three equally.
let distance, depth, shelfX, shelfY, slotHalf, cassetteWidth, tapeHeight
let pickup = 0, handoff = 0
function measure() {
  const centre = slot.offsetTop + slot.offsetHeight / 2
  distance = centre - tape.offsetTop
  shelfX = Math.max(-.168 * world.clientWidth, .092 * world.clientWidth - stage.clientWidth / 2)
  shelfY = .574 * world.clientHeight - tape.offsetTop
  cassetteWidth = tape.offsetWidth
  tapeHeight = tape.offsetHeight
  slotHalf = slot.offsetHeight / 2
  depth = cassetteWidth * .018
}
new ResizeObserver(() => {
  if (tape.hidden) return
  measure()
  if(document.body.hasAttribute('data-shelf') && !drag) pose(0,shelfX,1,shelfY)
  else pose(progress, offset, pickup, handoff)
}).observe(world)

function pose(value, side = 0, shelf = 0, extraY = 0) {
  progress = value
  offset = side
  pickup = shelf
  handoff = extraY
  const lift = Math.min(1, value / .72)
  const feed = Math.max(0, (value - .72) / .28)
  const scale = 1 - .502 * lift - .425 * shelf
  // Hold a constant angle and width once the VCR takes over. Move the
  // tape behind the fixed lip until even its trailing edge has cleared.
  const y = distance * lift + depth * lift - cassetteWidth * .13 * feed + extraY
  const tilt = 24 + 56 * lift + 44 * shelf
  tape.style.transform = 'translate(-50%,-50%) translate3d(' + side + 'px,' + y + 'px,0) scale(' + scale + ')'
  solid.style.transform = 'perspective('+(cassetteWidth*4.6)+'px) rotateZ(' + (-7 + 7*lift + 5.9*shelf) + 'deg) rotateX(' + tilt + 'deg) rotateY(' + (-11 * (1-lift-shelf)) + 'deg)'
  shadow.style.opacity = Math.max(0,1-lift)
  const cut = tapeHeight / 2 + (distance - slotHalf - y) / scale
  tape.style.clipPath = feed >= 1 ? 'inset(100% 0 0)' : lift >= .998 && Math.abs(side) < 2 ? 'inset(' + cut + 'px -12% -20%)' : 'none'
  slot.classList.toggle('open', value > .52 && value < .98 && Math.abs(side) < slot.offsetWidth*.32)
}

function move(target, duration, done, toShelf = false) {
  cancelAnimationFrame(motion)
  const start = performance.now(), from = progress, x = offset, y = handoff, held = pickup
  function step(now) {
    const fraction = Math.min(1, Math.max(0, (now-start)/duration))
    const ease = fraction * fraction * (3 - 2*fraction)
    const remain = 1 - ease
    const arc = !toShelf && held && target===0 ? -cassetteWidth * .24 * Math.sin(ease*Math.PI) : 0
    pose(from + (target-from)*ease, x*remain+(toShelf?shelfX*ease:0),
      held*remain+(toShelf?ease:0), y*remain+(toShelf?shelfY*ease:0)+arc)
    if (fraction < 1) motion = requestAnimationFrame(step)
    else done?.()
  }
  motion = requestAnimationFrame(step)
}

function snow(duration) {
  if (reduced) return
  const canvas = get('snow'), context = canvas.getContext('2d')
  const pixels = context.createImageData(canvas.width, canvas.height)
  const buffer = new Uint32Array(pixels.data.buffer)
  const start = performance.now()
  cancelAnimationFrame(noiseFrame)
  let last = -60
  function draw(now) {
    const elapsed = now-start
    if (elapsed >= duration) {
      canvas.style.opacity = 0
      return
    }
    if (elapsed-last > 48) {
      for (let i=0; i<buffer.length; i++) buffer[i] = 0xff000000 | (Math.random()*245|0)*65793
      context.putImageData(pixels,0,0)
      context.fillStyle = '#ffffff55'
      context.fillRect(0,elapsed/duration*110,170,4)
      canvas.style.opacity = .9*(1-elapsed/duration)
      last = elapsed
    }
    noiseFrame = requestAnimationFrame(draw)
  }
  noiseFrame = requestAnimationFrame(draw)
}

function approach() {
  if (state !== 'room' || drag) return
  prepareTape()
  if(!personalStart)loadStudio()
  sharpen(tape.querySelector('img'))
  sharpenSurface('label')
  shelfTap = null
  render('near')
  tape.disabled = get('action').disabled = true
  measure()
  pose(0,shelfX,1,shelfY)
  move(0,reduced ? 1 : 1120, () => {
    tape.disabled = get('action').disabled = false
  },true)
  vhsSound('key')
}
function takeTape() {
  if(state!=='near'||tape.disabled||drag) return
  if(!document.body.hasAttribute('data-shelf')) return insert()
  document.body.removeAttribute('data-shelf')
  tape.disabled = get('action').disabled = true
  measure()
  vhsSound('key')
  move(0,reduced ? 1 : 640,()=>{
    tape.setAttribute('aria-label','Вставить кассету')
    get('action').textContent='Вставить кассету'
    tape.disabled = get('action').disabled = false
  })
}
function insert() {
  if (state !== 'near' || tape.disabled || document.body.hasAttribute('data-shelf')) return
  drag = null
  tape.classList.remove('held')
  render('loading')
  measure()
  vhsSound('key')
  move(.72, reduced ? 50 : Math.max(140,650*(1-progress/.72)), () => {
    vhsSound('insert')
    window.tapeFeedback?.('medium')
    navigator.vibrate?.(16)
    move(.741, reduced ? 20 : 120, () => move(1, reduced ? 60 : 480, () => {
      crt.classList.add('on')
      snow(920)
      setTimeout(() => render('ready'), 920)
    }))
  })
}
get('walk').onclick = get('approach').onclick = approach
get('action').onclick = takeTape
function stepBack() {
  if (state !== 'near') return
  drag = null
  get('action').disabled = false
  tape.classList.remove('held')
  render('room')
  move(0,reduced ? 1 : 600,null,true)
}
slot.onclick = () => state === 'room' ? approach() : insert()
// At room distance the cassette is only a target for approaching the TV.
let shelfTap = null
// Pointer events already handle both taps and drags on the cassette. Keep
// the browser from treating a quick swipe here as a page fling.
tape.addEventListener('touchstart', event => {
  if (event.cancelable && event.touches.length === 1) event.preventDefault()
}, {passive:false})
tape.onpointerdown = event => {
  if (drag || tape.disabled || event.button !== 0 || !event.isPrimary) return
  if (state === 'room') {
    shelfTap = {id:event.pointerId,x:event.clientX,y:event.clientY}
    tape.setPointerCapture(event.pointerId)
    return
  }
  if (state !== 'near') return
  cancelAnimationFrame(motion)
  measure()
  tape.setPointerCapture(event.pointerId)
  const r = tape.getBoundingClientRect()
  drag = {id:event.pointerId,x:event.clientX,y:event.clientY,moved:false,
    startX:(event.clientX-r.left-r.width/2)/r.width,
    startY:(event.clientY-r.top-r.height/2)/r.height,
    width:r.width, height:r.height, shelf:document.body.hasAttribute('data-shelf')}
  tape.classList.add('held')
  window.tapeFeedback?.('light')
  vhsSound('key')
}
function steer(event) {
  if (shelfTap?.id === event.pointerId) {
    if (Math.hypot(event.clientX-shelfTap.x,event.clientY-shelfTap.y)>9) shelfTap = null
    return
  }
  if (drag?.id !== event.pointerId) return
  const dx = event.clientX-drag.x, dy = event.clientY-drag.y
  const travel = Math.hypot(dx,dy)
  if (travel > (event.pointerType==='touch' ? 10 : 7)) drag.moved = true
  if (!drag.moved) return
  const r = slot.getBoundingClientRect()
  // A thumb can hold either reel. Accept aiming the thumb itself at the VCR
  // as well as aligning the centre of the cassette with the slot.
  const fingerAtDeck = event.pointerType==='touch' &&
    event.clientX >= r.left-10 && event.clientX <= r.right+10 &&
    Math.abs(event.clientY-r.top-r.height/2) <= Math.max(23,r.height) &&
    (drag.shelf ? dx>20 : dy < -16)
  const ratio = r.width / slot.offsetWidth
  const x = (event.clientX - drag.startX*drag.width - r.left - r.width/2) / ratio
  const y = (event.clientY - drag.startY*drag.height - r.top - r.height/2) / ratio
  const tolerance = slot.offsetWidth * .55
  if(drag.shelf){
    document.body.removeAttribute('data-shelf')
    const gap=Math.hypot(x,y-depth)
    const lift=Math.max(0,1-gap/Math.hypot(shelfX,shelfY-distance-depth))
    const held=1-Math.min(1,Math.hypot(dx,dy)/Math.max(42,drag.width*.42))
    const align=lift*lift
    pose(.72*align, x*(1-.5*align),held*(1-align),distance+y-(distance+depth)*align)
    if(gap<tolerance*.55 || fingerAtDeck)insert()
    return
  }
  const aligned = Math.abs(x) < tolerance
  const lift = Math.min(aligned ? 1 : .72, Math.max(0,1-y/(-distance)))
  const pull = aligned ? lift*lift : 0
  pose(.72*lift,x*(1-.83*pull))
  if ((aligned && lift > .89) || fingerAtDeck) insert()
}
tape.onpointermove = steer
function release(event) {
  if (shelfTap?.id === event.pointerId) {
    if (event.type === 'pointerup') {
      steer(event)
      if (shelfTap) approach()
    }
    shelfTap = null
    return
  }
  if (drag?.id !== event.pointerId) return
  if (event.type === 'pointerup') steer(event)
  if (!drag) return
  const {moved,shelf} = drag
  drag = null
  tape.classList.remove('held')
  if (event.type === 'pointerup') {
    if (!moved) return takeTape()
    if (progress>.42 && Math.abs(offset)<slot.offsetWidth*.52) return insert()
  }
  if(shelf) document.body.setAttribute('data-shelf','')
  move(0,reduced ? 1 : 260,null,shelf)
}
tape.onpointerup = tape.onlostpointercapture = tape.onpointercancel = release
tape.onclick = event => { if (!event.detail) state === 'room' ? approach() : takeTape() }
function returnToMenu(message = '') {
  if(chapter && state==='playing' && !message)return showCard(true)
  chapter=null;clearTimeout(limitTimer)
  cancelAnimationFrame(motion)
  slot.classList.remove('open')
  resetSignal()
  render('ready',message)
  video.pause()
  vhsSound('key')
  snow(190)
}
get('stop').onclick = () => returnToMenu()
let resumeAfterPower=false
function switchTV(){
  if(!['playing','ready'].includes(state))return
  const off=document.body.toggleAttribute('data-standby')
  get('power').setAttribute('aria-pressed',String(!off))
  get('power').setAttribute('aria-label',off?'Включить телевизор':'Выключить телевизор')
  crt.classList.toggle('on',!off)
  get('rewind').disabled=get('stop').disabled=off||state!=='playing'
  for(const id of ['mute','pause','quieter','louder','up','down'])get(id).disabled=off
  if(off){
    resumeAfterPower=state==='playing'&&!video.paused
    clearTimeout(endTimer)
    if(resumeAfterPower)video.pause()
    setRoomMusic('standby')
    vhsSound('stop')
  }else{
    vhsSound('key')
    snow(350)
    setRoomMusic(state)
    if(state==='playing' && video.ended)showCard()
    else if(resumeAfterPower)play()
  }
}
get('power').onclick=switchTV

function play() {
  video.play().catch(error => {
    if (state !== 'playing' || error.name === 'AbortError') return
    returnToMenu(error.name === 'NotAllowedError' ? 'Нажмите ▶' : 'Запись пока недоступна')
  })
}

function startFilm(at = 0,segment = null) {
  chapter=segment;clearTimeout(limitTimer)
  if (state !== 'ready' && state !== 'card') return
  cancelAnimationFrame(motion)
  slot.classList.remove('open')
  resetSignal()
  prepareTape()
  setDeckVolume(video, volume / 100)
  if (video.error) video.load()
  video.currentTime = typeof at === 'number' ? at : 0
  drawLyrics()
  render('playing')
  crt.classList.add('locking')
  displayMode('▶ PLAY')
  vhsSound('play')
  snow(440)
  play()
}
video.onerror = () => {
  if(recoverTape())return
  if (state === 'playing') returnToMenu('Запись пока недоступна')
}
video.onplaying = () => {
  document.body.removeAttribute('data-paused')
  if (state !== 'playing') return
  crt.classList.add('running')
  get('pause').classList.add('active')
  get('pause').textContent = 'Пауза'
  if (crt.classList.contains('locking')) {
    clearTimeout(lockTimer)
    lockTimer = setTimeout(() => crt.classList.remove('locking'),900)
  }
  displayMode('▶ PLAY',video.currentTime<1 ? 650 : 1300)
}
video.onpause = () => {
  clearTimeout(captionTimer)
  document.body.setAttribute('data-paused','')
  crt.classList.remove('running')
  if (state !== 'playing' || video.ended) return
  get('pause').classList.remove('active')
  get('pause').textContent = 'Смотреть'
  displayMode('Ⅱ PAUSE')
}
video.onended = () => {
  if (state !== 'playing') return
  get('osd').hidden=true
  get('pause').classList.remove('active')
  get('pause').textContent = 'Повторить'
  endTimer = setTimeout(showCard,850)
}
video.onclick = get('pause').onclick = () => {
  if (state === 'ready') return titles[selected].click()
  if (state === 'card') return playChapter('party')
  if (state !== 'playing') return
  clearTimeout(endTimer)
  vhsSound('key')
  if (video.paused) play()
  else video.pause()
}
get('rewind').onclick = () => {
  clearTimeout(endTimer)
  vhsSound('wind')
  video.currentTime = chapter ? chapter[0]/24 : 0
  displayMode('◀◀ REW',660)
  snow(430)
  if (video.paused) play()
}
document.onkeydown = event => {
  if(get('book').open)return
  if(document.body.hasAttribute('data-standby'))return
  if (event.key === 'Escape') {
    if (state === 'playing' || state === 'card') returnToMenu()
    else stepBack()
  }
  const passive = !event.target.closest('button,a')
  if (passive && ['Enter',' '].includes(event.key)) {
    event.preventDefault()
    if (state === 'room') approach()
    else if (state === 'near') takeTape()
    else if (state !== 'loading') get('pause').click()
    return
  }
  if (state !== 'ready') return
  if (['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault()
    navigate()
  }
}
render('room')
measure()
pose(0,shelfX,1,shelfY)

// The studio title is a freeze frame, preloaded on the approach.
let studioLoaded=false
function loadStudio(){
  if(studioLoaded || personalStart)return
  studioLoaded=true
  menu.classList.add('studio')
  const cover=get('recording')
  const title=new Image()
  title.className='silver'
  title.alt='Корпоратив «Утренник»'
  title.onload=()=>{
    cover.querySelector('span').hidden=true
    cover.append(title)
  }
  title.src='assets/corporate.webp?v=clean30'
}

// Reframe the existing live dance, keeping the soundtrack and caption timing intact.
function frameDance(){
  const t=video.currentTime
  const shot=''
  if(video.dataset.shot!==shot) video.dataset.shot=shot
}
for(const event of ['timeupdate','seeking','seeked','playing','loadedmetadata'])video.addEventListener(event,frameDance)

// On phones, have the JPEG ready before tapping so the native sheet can
// open synchronously. A long press remains possible in embedded browsers.
const people=['Лена','Марина','Катя','Маша','Лида','Настя','Лиза','Саша']
const book=get('book'),prints=get('prints'),big=get('enlarged'),portrait=get('portrait')
const take=get('takePrint'),hint=get('photoHint'),back=get('backBook')
const mobile=matchMedia('(pointer:coarse)').matches || /iPhone|iPad|Android/i.test(navigator.userAgent)
const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const albumSrc=save.href
const offline=location.protocol==='file:'
const fileCache=new Map()
const all=-1
let chosen=all, selection=0, failedShare=false
const fileName=i=>i===all?'Звёздочки этого года.jpg':people[i]+'.jpg'
const source=i=>i===all?albumSrc:'assets/portrait-'+i+'.jpg'
function canSend(file){
  try{return mobile && !failedShare && !!navigator.share && !!navigator.canShare?.({files:[file]})}
  catch{return false}
}
const canSendJpeg=canSend(new File(['x'],'photo.jpg',{type:'image/jpeg'}))
const localReaders=new Map()
window.receivePhoto=(i,data)=>localReaders.get(i)?.(Uint8Array.from(atob(data),c=>c.charCodeAt(0)))
window.preparePrint=data=>window.receivePhoto(all,data)
function offlineBytes(i){
  return new Promise((resolve,reject)=>{
    const loader=document.createElement('script')
    localReaders.set(i,resolve)
    loader.src=i===all?'assets/print.js':'assets/portrait-'+i+'.js'
    loader.onload=loader.onerror=()=>{loader.remove();localReaders.delete(i);reject(Error('Missing local photo'))}
    document.head.append(loader)
  })
}
function preparePhoto(i){
  if(fileCache.has(i))return fileCache.get(i)
  const promise=(async()=>{
    let bytes
    if(offline)bytes=await offlineBytes(i)
    else {
      const res=await fetch(source(i),{priority:'low'})
      if(!res.ok)throw Error('Missing JPEG')
      bytes=new Uint8Array(await res.arrayBuffer())
    }
    if(bytes[0]!==255||bytes[1]!==216)throw Error('Invalid JPEG')
    const file=new File([bytes],fileName(i),{type:'image/jpeg'})
    return {file,url:URL.createObjectURL(file)}
  })().catch(()=>{fileCache.delete(i);return null})
  fileCache.set(i,promise)
  return promise
}
// Album and replay are independent once the tape has been played.
const again=get('again'),browse=get('browse')
again.textContent='Корпоратив'
browse.textContent='Открытки'
save.hidden=true



const downloadIcon='<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg>'
const sheetLink=document.createElement('a')
sheetLink.id='sheetLink'
sheetLink.download=fileName(all)
sheetLink.href=albumSrc
sheetLink.innerHTML=downloadIcon+'Скачать альбом'
const binding=book.querySelector('.binding')
const signed=document.createElement('div')
signed.className='signed'
signed.setAttribute('aria-live','polite')
const label=document.createElement('span')
signed.append(label,take)
big.append(signed)
prints.before(big)
binding.querySelector('.paperActions').append(sheetLink)
binding.prepend(back)
take.innerHTML=downloadIcon
back.textContent='К фото'
prints.setAttribute('aria-label','Фотографии с утренника')
let warmed=false,coverFile,currentFile,lastIndex=0,swipe
function warmBook(){
 if(warmed)return
 warmed=true
 for(const [src,cls] of [['portraits.jpg','loaded'],['autographs.webp','ink'],['stars-line.webp','titled']]){
  const img=new Image()
  img.onload=()=>book.classList.add(cls)
  img.src='assets/'+src
 }
 if(canSendJpeg||offline)preparePhoto(all).then(item=>{
  if(item){coverFile=item;sheetLink.href=item.url}
 })
}
for(const [i,name] of people.entries()){
 const tile=document.createElement('button')
 tile.setAttribute('aria-label',name)
 tile.innerHTML='<span>'+name+'</span>'
 tile.style.setProperty('--x',(8+(i%4)*272)*100/832+'%')
 tile.style.setProperty('--y',(8+(i<4?0:245))*100/298+'%')
 tile.onclick=()=>openBook(i)
 prints.append(tile)
}
function turnPage(dir){
 if(chosen===all)return
 openBook((chosen+people.length+dir)%people.length)
}
book.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')turnPage(e.key==='ArrowLeft'?-1:1)
})
big.addEventListener('touchstart',e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true})
big.addEventListener('touchend',e=>{
 if(!swipe)return
 const dx=e.changedTouches[0].clientX-swipe.clientX
 const dy=e.changedTouches[0].clientY-swipe.clientY
 if(Math.abs(dx)>Math.max(42,1.7*Math.abs(dy)))turnPage(dx>0?-1:1)
 swipe=null
},{passive:true})
function openBook(i=lastIndex){
 const stamp=++selection
 chosen=i
 const whole=i===all
 if(!whole)lastIndex=i
 warmBook()
 currentFile=whole?coverFile:null
 book.classList.toggle('whole',whole)
 portrait.classList.toggle('whole',whole)
 portrait.alt=whole?'Звёздочки этого года':people[i]
 label.textContent=portrait.alt
 label.style.backgroundPosition='50% '+(100*i/7)+'%'
 for(const [k,tile] of [...prints.children].entries())tile.setAttribute('aria-pressed',String(i===k))
 back.hidden=!whole
 prints.hidden=whole
 big.hidden=false
 take.download=fileName(i)
 take.href=source(i)
 take.title='Скачать фото — '+portrait.alt
 take.setAttribute('aria-label',take.title)
 const press=apple&&(!canSendJpeg||failedShare)
 take.hidden=whole
 sheetLink.hidden=whole&&press
 hint.textContent=whole&&press?'Удерживайте снимок, чтобы сохранить его':''
 if(!book.open){
  book.showModal()
  book.scrollTop=0
  get('closeBook').focus({preventScroll:true})
 }
 if(whole)back.focus({preventScroll:true})
 const t=prints.children[lastIndex]
 big.style.setProperty('--x',t.style.getPropertyValue('--x'))
 big.style.setProperty('--y',t.style.getPropertyValue('--y'))
 portrait.removeAttribute('src')
 if(!offline&&!canSendJpeg)portrait.src=source(i)
 else preparePhoto(i).then(item=>{
   if(stamp!==selection||!book.open)return
   currentFile=item
   portrait.src=take.href=item?.url||source(i)
 })
}
function sendPhoto(event,i,item){
 if(window.downloadPrint?.(i)){event.preventDefault();return}
 const fallback=apple&&(failedShare||!canSendJpeg)
 if(fallback){
  event.preventDefault()
  if(i===all)openBook(all)
  else hint.textContent='Удерживайте снимок, чтобы сохранить его'
  return
 }
 if(!offline&&(!canSendJpeg||failedShare))return
 if(item&&(!canSendJpeg||failedShare))return
 event.preventDefault()
 const stamp=selection
 function deliver(ready){
  if(stamp!==selection||!book.open)return
  hint.textContent=''
  if(!ready){hint.textContent='Фото пока недоступно. Попробуйте ещё раз';return}
  if(canSend(ready.file)){
   const retry=err=>{
    if(err.name==='AbortError'||stamp!==selection||!book.open)return
    if(err.name!=='NotAllowedError')failedShare=true
    if(apple&&failedShare){openBook(i);hint.textContent='Удерживайте снимок, чтобы сохранить его'}
    else hint.textContent='Нажмите на стрелку ещё раз'
   }
   try{navigator.share({files:[ready.file]}).catch(retry)}catch(e){retry(e)}
  }else{
   const link=document.createElement('a')
   link.href=ready.url;link.download=fileName(i);link.click()
  }
 }
 if(item)return deliver(item)
 hint.textContent='Загружаю…'
 preparePhoto(i).then(deliver)
}
browse.onclick=()=>openBook()
get('closeBook').onclick=()=>book.close()
book.addEventListener('close',()=>{selection++;portrait.removeAttribute('src')})
book.addEventListener('cancel',e=>{if(chosen===all){e.preventDefault();openBook()}})
back.onclick=()=>openBook()
take.onclick=e=>sendPhoto(e,chosen,currentFile)
sheetLink.onclick=e=>sendPhoto(e,all,coverFile)
// All chapter points are on the same 24fps master. The first play stays continuous.
let chapter=null, limitTimer=0
const chapters={
 party:[0,1789],
 prints:[1789,2246],
 message:[2246,3736]
}
function armLimit(){
 clearTimeout(limitTimer)
 if(!chapter||state!=='playing'||video.paused||video.seeking)return
 const ms=(chapter[1]/24-video.currentTime)*1000/video.playbackRate
 if(ms<=29){showCard(true);return}
 limitTimer=setTimeout(armLimit,Math.min(800,Math.max(8,ms-26)))
}
for(const type of ['playing','timeupdate','seeked','ratechange'])video.addEventListener(type,armLimit)
video.addEventListener('pause',()=>clearTimeout(limitTimer))
function playChapter(key){
 if(book.open)book.close()
 if(state==='room'){loadStudio();render('ready')}
 if(state!=='card'&&state!=='ready')return
 startFilm(chapters[key][0]/24,chapters[key])
}
again.onclick=()=>playChapter('party')
get('talk').onclick=()=>playChapter('message')
const reel=document.createElement('button')
reel.id='reel'
reel.textContent='На ТВ'
reel.setAttribute('aria-label','Смотреть открытки на телевизоре')
reel.onclick=()=>playChapter('prints')
sheetLink.before(reel)


function attachTelegram() {
  const app=window.Telegram?.WebApp
  if(!app || document.documentElement.classList.contains('in-tg'))return
  const root=document.documentElement
  const modern=app.isVersionAtLeast('8.0')
  const mobileApp=['android','android_x','ios'].includes(app.platform)
  const safe=fn=>{try{fn()}catch{}}
  function resizeTG(){
    const height=app.viewportStableHeight
    if(height>0)root.style.setProperty('--mt-height',height+'px')
    for(const side of ['top','bottom','left','right']){
      const gap=(app.safeAreaInset?.[side]||0)+(app.contentSafeAreaInset?.[side]||0)
      root.style.setProperty('--mt-'+side,gap+'px')
    }
  }
  resizeTG()
  root.classList.add('in-tg')
  app.onEvent('viewportChanged',e=>{if(e.isStateStable)resizeTG()})
  if(app.isVersionAtLeast('6.9'))safe(()=>app.setHeaderColor('#170e09'))
  if(app.isVersionAtLeast('6.1'))safe(()=>app.setBackgroundColor('#170e09'))
  if(modern){
    for(const event of ['safeAreaChanged','contentSafeAreaChanged','fullscreenChanged'])
      app.onEvent(event,resizeTG)
    app.onEvent('fullscreenFailed',()=>app.expand())
    app.onEvent('deactivated',()=>{
      if(!video.paused)video.pause()
      window.setRoomMusic('standby')
    })
    app.onEvent('activated',()=>{
      if(!document.body.hasAttribute('data-standby'))window.setRoomMusic(state)
    })
    if(mobileApp&&!app.isFullscreen)safe(()=>app.requestFullscreen())
  }
  if(!app.isExpanded&&!app.isFullscreen)app.expand()

  // Keep the native swipe available outside the cassette interaction.
  let blocked=false
  function syncControls(){
    const block=state==='near'||state==='loading'
    if(block!==blocked && app.isVersionAtLeast('7.7')){
      blocked=block
      safe(()=>block?app.disableVerticalSwipes():app.enableVerticalSwipes())
    }
    if(app.isVersionAtLeast('6.1')){
      const backNeeded=book.open||state==='near'||state==='playing'
      safe(()=>backNeeded?app.BackButton.show():app.BackButton.hide())
    }
  }
  if(app.isVersionAtLeast('6.1')){
    app.BackButton.onClick(()=>{
      if(book.open){
        if(chosen===all)openBook()
        else book.close()
      }else if(state==='near')stepBack()
      else if(state==='playing'){
        if(document.body.hasAttribute('data-standby'))switchTV()
        returnToMenu()
      }
    })
    window.tapeFeedback=style=>safe(()=>app.HapticFeedback.impactOccurred(style))
  }
  const observer=new MutationObserver(syncControls)
  observer.observe(book,{attributes:true,attributeFilter:['open']})
  observer.observe(document.body,{attributes:true,attributeFilter:['data-state']})
  syncControls()
  if(modern&&location.protocol==='https:'){
    window.downloadPrint=i=>{
      // On iOS keep the share sheet's Save Image action when available.
      if(apple&&canSendJpeg&&!failedShare)return false
      try{
        const url=new URL(source(i),location.href)
        if(url.origin!==location.origin)return false
        app.downloadFile({url:url.href,file_name:fileName(i)})
        return true
      }catch{return false}
    }
  }
  if(world.classList.contains('framed'))app.ready()
  else window.addEventListener('matinee:framed',()=>app.ready(),{once:true})
}
window.addEventListener('matinee:telegram',attachTelegram,{once:true})
attachTelegram()


