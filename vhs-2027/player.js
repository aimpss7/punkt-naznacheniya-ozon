const get = id => document.getElementById(id)
const tape = get('tape')
const solid = tape.querySelector('.tape-solid')
const shadow = tape.querySelector('.tape-shadow')
const slot = get('slot')
const crt = get('screen')
const video = get('film')
const level = get('level')
let volume = 70
let levelTimer
function changeVolume(step) {
  volume = Math.min(100, Math.max(0, volume + step))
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
const world = document.querySelector('.world')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
let state, drag, motion, progress = 0, offset = 0
const menu = get('index')
let noiseFrame, osdTimer, lockTimer, endTimer
let selected = 0
const titles = [get('recording'),get('sasha')]
const personalStart = Number(video.dataset.personal || 0)
const photo = get('photo'), save = get('save')
titles[1].hidden = !personalStart
function preloadPostcard(){
  if (!photo.dataset.preview || photo.hasAttribute('src')) return
  photo.onload = () => {
    photo.hidden = false
    photo.previousElementSibling.hidden = true
    save.href = photo.dataset.original
    save.hidden = state !== 'card'
  }
  photo.src = photo.dataset.preview
}
function highlight(index) {
  selected = index
  titles.forEach((item,i) => item.setAttribute('aria-pressed',String(i === index)))
}
function navigate() {
  if (!personalStart) return
  vhsSound('select')
  highlight(1-selected)
}
function showCard() {
  resetSignal()
  render('card')
  preloadPostcard()
}
get('up').onclick = get('down').onclick = navigate
get('recording').onclick = startFilm
get('sasha').onclick = () => startFilm(personalStart)

// Word boundaries follow the vocal track in full.mp4.
const lines = [
  {text:'В лесу родился\nнаш Захар,', beats:[0,.13,1.05,2.1,2.66,3.84]},
  {text:'В лесу он\nжил и рос.', beats:[4.06,4.2,5.14,5.78,6.43,6.91,7.88]},
  {text:'На утренник он\nцелый воз', beats:[8.2,8.68,9.78,10.15,11.07,11.93]},
  {text:'Морковок нам\nпривёз!', beats:[12.18,13.21,13.77,14.88]}
]
const lyrics = get('lyrics')
let currentLine, captionTimer, words = []
function drawLyrics() {
  clearTimeout(captionTimer)
  const time = (video.currentTime - 6.21) * 1.095
  if (time < 0 || time >= 14.9) {
    if (currentLine) { lyrics.replaceChildren(); currentLine = null; words = [] }
    if (time < 0 && !video.paused && state === 'playing') {
      captionTimer = setTimeout(drawLyrics, Math.max(50, (6.21 - video.currentTime) * 1000 / video.playbackRate))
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
  if(state==='playing' && video.duration-seconds<12) preloadPostcard()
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
  const loaded = ['ready','playing','card'].includes(state)
  get('message').textContent = message
  get('approach').hidden = state !== 'room'
  get('action').hidden = !['room','near'].includes(state)
  get('action').textContent = state === 'room' ? 'Подойти к телевизору' : 'Потяните кассету вверх'
  tape.hidden = loaded
  tape.disabled = state === 'loading'
  tape.setAttribute('aria-label',state === 'room' ? 'Взять кассету' : 'Вставить кассету')
  save.hidden = state !== 'card' || photo.hidden
  get('controls').hidden = !loaded
  menu.hidden = state !== 'ready'
  get('card').hidden = state !== 'card'
  get('up').hidden = get('down').hidden = menu.hidden || !personalStart
  get('controls').classList.toggle('single',!personalStart && !menu.hidden)
  get('rewind').hidden = state === 'ready'
  get('rewind').disabled = state === 'card'
  get('stop').hidden = state === 'ready'
  get('pause').classList.remove('active')
  get('pause').textContent = state === 'ready' ? 'Выбрать' : 'Повторить'
  if (state === 'ready') highlight(0)
  crt.classList.toggle('on', loaded)
}

function frameRoom() {
  const width = document.documentElement.clientWidth
  const height = document.querySelector('main').clientHeight
  const distant = Math.min(height * 1.34, Math.max(width * 1.06, height * .706))
  const close = Math.max(distant, Math.min(width * 2.05, height * (width > height ? 1.53 : 1.12)))
  // Keep the bottom of the photograph below the viewport during the camera sway.
  world.style.setProperty('--floor-limit', (height * 1.01 - close * .69) + 'px')
  world.style.width = close + 'px'
  world.style.setProperty('--far', distant / close)
}
new ResizeObserver(frameRoom).observe(document.querySelector('main'))
frameRoom()
requestAnimationFrame(() => requestAnimationFrame(() => world.classList.add('framed')))

// Progress 0 is in hand, 0.72 is the lip of the slot, 1 is inside.
let distance, depth
function measure() {
  distance = slot.offsetTop + slot.offsetHeight / 2 - tape.offsetTop
  depth = tape.offsetWidth * .032
}
new ResizeObserver(() => {
  if (!tape.hidden) {
    measure()
    pose(progress, offset)
  }
}).observe(tape)

function pose(value, side = 0) {
  progress = value
  offset = side
  const lift = Math.min(1, value / .72)
  const feed = Math.max(0, (value - .72) / .28)
  const scale = 1 - .5 * lift - .025 * feed
  const y = distance * lift
  const reach = depth * lift * (1 - feed)
  tape.style.transform = 'translate(-50%,-50%) translate3d(' + side + 'px,' + (y + reach) + 'px,0) scale(' + scale + ')'
  solid.style.transform = 'perspective(650px) rotateZ(' + (-8 + 8*lift) + 'deg) rotateX(' + (24 + 54*lift + 12*feed) + 'deg) rotateY(' + (-14 + 14*lift) + 'deg)'
  shadow.style.opacity = 1 - lift
  tape.style.clipPath = feed > 0 ? 'inset(' + (25 + 40*feed) + '% -10% -10%)' : 'none'
  slot.classList.toggle('open', value > .59 && value < .99)
}

function move(target, duration, done) {
  cancelAnimationFrame(motion)
  const start = performance.now(), from = progress, x = offset
  function step(now) {
    const fraction = Math.min(1, Math.max(0, (now-start)/duration))
    const ease = fraction * fraction * (3 - 2*fraction)
    pose(from + (target-from)*ease, x*(1-ease))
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
  if(state !== 'room') return
  if(!reduced) {
    tape.classList.add('lifting')
    setTimeout(()=>tape.classList.remove('lifting'),1460)
  }
  render('near')
  measure()
  pose(0)
  vhsSound('key')
}
function insert() {
  if (state !== 'near') return
  drag = null
  tape.classList.remove('held','lifting')
  render('loading')
  vhsSound('key')
  move(.72, reduced ? 50 : Math.max(80,580*(1-progress/.72)), () => {
    vhsSound('insert')
    navigator.vibrate?.(16)
    // The transport catches, pauses against the spring and pulls the tape in.
    move(.755, reduced ? 20 : 100, () => move(1, reduced ? 60 : 385, () => {
      crt.classList.add('on')
      snow(520)
      setTimeout(() => render('ready'), 500)
    }))
  })
}
get('approach').onclick = approach
get('action').onclick = () => state === 'room' ? approach() : insert()
function stepBack() {
  if (state !== 'near') return
  cancelAnimationFrame(motion)
  drag = null
  tape.classList.remove('lifting','held')
  pose(0)
  slot.classList.remove('open')
  render('room')
}
slot.onclick = () => state === 'room' ? approach() : insert()
tape.onpointerdown = event => {
  if (drag || event.button !== 0) return
  const fromShelf = state === 'room'
  if (fromShelf) approach()
  if (state !== 'near') return
  cancelAnimationFrame(motion)
  tape.setPointerCapture(event.pointerId)
  const ratio = tape.parentNode.getBoundingClientRect().width/tape.parentNode.offsetWidth
  if (!fromShelf) {tape.classList.remove('lifting');vhsSound('key')}
  tape.classList.add('held','returned')
  drag = {fromShelf,id:event.pointerId,x:event.clientX,y:event.clientY,ratio,initial:progress,side:offset,moved:false,
    travel:(tape.offsetTop-slot.offsetTop)*ratio, slotWidth:slot.offsetWidth}
}
tape.onpointermove = event => {
  if (drag?.id !== event.pointerId) return
  const dx = event.clientX-drag.x, dy = drag.y-event.clientY
  if (Math.hypot(dx,dy)>6) drag.moved = true
  if (drag.fromShelf) {
    if (!drag.moved) return
    tape.classList.remove('lifting')
    const r=slot.getBoundingClientRect()
    const dist=Math.hypot(event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2)
    if (dist<Math.max(28,r.width*.52)) {insert();return}
    const k=world.getBoundingClientRect().width/world.offsetWidth
    const lift=Math.max(0,Math.min(.7,.72*(1-(event.clientY-r.top)/(-distance*k))))
    pose(lift,(event.clientX-r.left-r.width/2)/k)
    return
  }
  const {travel,slotWidth} = drag
  const lift = Math.max(0,Math.min(1,drag.initial/.72+dy/travel))
  const side = Math.max(-travel,Math.min(travel,drag.side+dx/drag.ratio))
  const aligned = Math.abs(side) < slotWidth * .5
  const travelLimit = aligned ? lift : Math.min(lift,.74)
  pose(.72*travelLimit,side*(1-.65*travelLimit))
  if (aligned && lift > .90) {
    tape.releasePointerCapture(event.pointerId)
    insert()
  }
}
function release(event) {
  if (drag?.id !== event.pointerId) return
  tape.classList.remove('held')
  const clicked = !drag.moved
  const fromShelf = drag.fromShelf
  drag = null
  if (fromShelf && clicked) return
  if (event.type === 'pointerup' && (clicked || (progress>.44 && Math.abs(offset)<slot.offsetWidth*.32))) insert()
  else move(0,260)
}
tape.onpointerup = tape.onlostpointercapture = tape.onpointercancel = release
tape.onclick = event => { if (!event.detail) state === 'room' ? approach() : insert() }
function returnToMenu(message = '') {
  resetSignal()
  render('ready',message)
  video.pause()
  vhsSound('key')
  snow(190)
}
get('stop').onclick = () => returnToMenu()

function play() {
  video.play().catch(error => {
    if (state !== 'playing' || error.name === 'AbortError') return
    returnToMenu(error.name === 'NotAllowedError' ? 'Нажмите ▶' : 'Запись пока недоступна')
  })
}

function startFilm(at = 0) {
  if (state !== 'ready' && state !== 'card') return
  resetSignal()
  if (!video.hasAttribute('src')) video.src = './full.mp4'
  setDeckVolume(video, volume / 100)
  if (video.error) video.load()
  video.currentTime = typeof at === 'number' ? at : 0
  drawLyrics()
  render('playing')
  crt.classList.add('locking')
  displayMode('▶ PLAY')
  vhsSound('play')
  snow(820)
  play()
}
video.onerror = () => {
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
  displayMode('▶ PLAY',1300)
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
  endTimer = setTimeout(showCard,600)
}
video.onclick = get('pause').onclick = () => {
  if (state === 'ready') return titles[selected].click()
  if (state === 'card') return startFilm()
  if (state !== 'playing') return
  clearTimeout(endTimer)
  vhsSound('key')
  if (video.paused) play()
  else video.pause()
}
get('rewind').onclick = () => {
  clearTimeout(endTimer)
  vhsSound('wind')
  video.currentTime = 0
  displayMode('◀◀ REW',660)
  snow(430)
  if (video.paused) play()
}
document.onkeydown = event => {
  if (event.key === 'Escape') {
    if (state === 'playing' || state === 'card') returnToMenu()
    else stepBack()
  }
  if (state !== 'ready') return
  if (['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault()
    navigate()
  }
  if (event.key === 'Enter' && !titles.includes(document.activeElement)) {
    event.preventDefault()
    titles[selected].click()
  }
}
render('room')
