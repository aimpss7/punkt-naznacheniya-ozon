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

// The button's layout box stays in the hand position. Shelf, hand and
// loading poses only transform it. Camera zoom affects all three equally.
let distance, depth, shelfX, shelfY, slotHalf, cassetteWidth, tapeHeight
let pickup = 0, handoff = 0
function measure() {
  const centre = slot.offsetTop + slot.offsetHeight / 2
  distance = centre - tape.offsetTop
  shelfX = -.17 * world.clientWidth
  shelfY = .576 * world.clientHeight - tape.offsetTop
  cassetteWidth = tape.offsetWidth
  tapeHeight = tape.offsetHeight
  slotHalf = slot.offsetHeight / 2
  depth = cassetteWidth * .046
}
new ResizeObserver(() => {
  if (tape.hidden) return
  measure()
  if(state === 'room' && !drag) pose(0,shelfX,1,shelfY)
  else pose(progress, offset, pickup, handoff)
}).observe(world)

function pose(value, side = 0, shelf = 0, extraY = 0) {
  progress = value
  offset = side
  pickup = shelf
  handoff = extraY
  const lift = Math.min(1, value / .72)
  const feed = Math.max(0, (value - .72) / .28)
  const scale = 1 - .5 * lift - .015 * feed - .37 * shelf
  // At the lip the leading edge meets the top of the aperture. The deck
  // then draws the rear edge through that same fixed line.
  const y = distance * lift + depth * lift * (1 - 3.05 * feed) + extraY
  const tilt = 24 + 49 * lift + 14 * feed + 45 * shelf
  tape.style.transform = 'translate(-50%,-50%) translate3d(' + side + 'px,' + y + 'px,0) scale(' + scale + ')'
  solid.style.transform = 'perspective(650px) rotateZ(' + (-8 + 8*lift + shelf) + 'deg) rotateX(' + tilt + 'deg) rotateY(' + (-14 * (1-lift-shelf)) + 'deg)'
  shadow.style.opacity = Math.max(0,1-lift)
  const cut = tapeHeight / 2 + (distance - slotHalf - y) / scale
  tape.style.clipPath = feed >= 1 ? 'inset(100% 0 0)' : feed > 0 ? 'inset(' + cut + 'px -12% -20%)' : 'none'
  slot.classList.toggle('open', value > .545 && value < .99)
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
  render('near')
  measure()
  move(0,reduced ? 1 : 970)
  vhsSound('key')
}
function insert() {
  if (state !== 'near' && state !== 'room') return
  drag = null
  tape.classList.remove('held')
  render('loading')
  measure()
  vhsSound('key')
  move(.72, reduced ? 50 : Math.max(130,580*(1-progress/.72)), () => {
    vhsSound('insert')
    navigator.vibrate?.(16)
    move(.755, reduced ? 20 : 100, () => move(1, reduced ? 60 : 445, () => {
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
  drag = null
  tape.classList.remove('held')
  render('room')
  move(0,reduced ? 1 : 600,null,true)
}
slot.onclick = () => state === 'room' ? approach() : insert()
tape.onpointerdown = event => {
  if (drag || event.button !== 0 || !['room','near'].includes(state)) return
  cancelAnimationFrame(motion)
  measure()
  tape.setPointerCapture(event.pointerId)
  const r = tape.getBoundingClientRect()
  drag = {id:event.pointerId,x:event.clientX,y:event.clientY,moved:false,
    startX:(event.clientX-r.left-r.width/2)/r.width,
    startY:(event.clientY-r.top-r.height/2)/r.height,
    width:r.width, height:r.height, fromShelf:state==='room',angle:pickup}
  tape.classList.add('held')
  vhsSound('key')
}
function steer(event) {
  if (drag?.id !== event.pointerId) return
  const dx = event.clientX-drag.x, dy = event.clientY-drag.y
  if (Math.hypot(dx,dy)>6) drag.moved = true
  if (!drag.moved) return
  const r = slot.getBoundingClientRect()
  const ratio = r.width / slot.offsetWidth
  const x = (event.clientX - drag.startX*drag.width - r.left - r.width/2) / ratio
  const y = (event.clientY - drag.startY*drag.height - r.top - r.height/2) / ratio
  const tolerance = slot.offsetWidth * .55
  if (drag.fromShelf) {
    // Keep the receiver still while the finger moves the cassette off the shelf.
    const gap = Math.hypot(x,y-depth)
    const blend = Math.min(1,gap/Math.hypot(shelfX,shelfY-distance-depth))
    pose(.72*(1-blend),x,blend,(distance+depth)*blend+y-depth)
    if (gap < tolerance*.86) insert()
    return
  }
  const aligned = Math.abs(x) < tolerance
  const lift = Math.min(aligned ? 1 : .72, Math.max(0,1-y/(-distance)))
  const pull = aligned ? lift*lift : 0
  const rest = drag.angle * Math.max(0,1-Math.hypot(dx,dy)/70)
  const travel = lift*(1-rest)
  pose(.72*travel, x*(1-.83*pull*(1-rest)),rest,
       (distance+y)*rest)
  if (aligned && travel > .90) insert()
}
tape.onpointermove = steer
function release(event) {
  if (drag?.id !== event.pointerId) return
  if (event.type === 'pointerup') steer(event)
  if (!drag) return
  const {moved,fromShelf} = drag
  drag = null
  tape.classList.remove('held')
  if (event.type === 'pointerup') {
    if (!moved) return fromShelf ? approach() : insert()
    if (progress>.42 && Math.abs(offset)<slot.offsetWidth*.52) return insert()
  }
  move(0,reduced ? 1 : 260,null,fromShelf)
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
  if (!video.hasAttribute('src')) video.src = './full.mp4?v=2'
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
measure()
pose(0,shelfX,1,shelfY)
