const element = id => document.getElementById(id);
const game = element('game');
const music = element('music');
const start = element('start');
const notice = element('cue');
let mode = 'loading';
let muted = false;
let soundActivated = false;
let noticeTimer;
let mark = 0;
let lastCar = 1;
let latestSeconds = 72;
let warned = false;
let audio;
let sprayGain;

const canvas = element('scene');
const songStart = Number(music.dataset.start || 0);
const songEnd = Number(music.dataset.end || Infinity);
music.addEventListener('loadedmetadata', () => {
  if (music.currentTime < songStart) music.currentTime = songStart;
});
music.addEventListener('timeupdate', () => {
  if (music.currentTime >= songEnd) music.currentTime = songStart;
});

function send(name, detail) {
  window.dispatchEvent(new CustomEvent(`wash:${name}`, {detail}));
}

function syncMusic() {
  if (mode === 'playing' && soundActivated && !muted && music.hasAttribute('src')) {
    music.volume = 0.43;
    if (music.paused) music.play().catch(() => {});
  } else {
    music.pause();
  }
}

function primeEffects() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  if (!audio) {
    audio = new Context();
    const noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
    const stream = audio.createBufferSource();
    const band = audio.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1600;
    band.Q.value = 0.9;
    sprayGain = audio.createGain();
    sprayGain.gain.value = 0;
    stream.buffer = noise;
    stream.loop = true;
    stream.connect(band).connect(sprayGain).connect(audio.destination);
    stream.start();
  }
  if (audio.state === 'suspended') audio.resume().catch(() => {});
}

function water(on) {
  if (sprayGain) sprayGain.gain.setTargetAtTime(on && !muted ? 0.11 : 0, audio.currentTime, 0.033);
}

function cleanSound() {
  if (!audio || muted) return;
  const startAt = audio.currentTime;
  [440, 554.37, 659.25].forEach((hz, index) => {
    const note = audio.createOscillator(), envelope = audio.createGain(), at = startAt + index * 0.075;
    note.type = 'sine';
    note.frequency.value = hz;
    envelope.gain.setValueAtTime(0.001, at);
    envelope.gain.exponentialRampToValueAtTime(0.16, at + 0.025);
    envelope.gain.exponentialRampToValueAtTime(0.001, at + 0.26);
    note.connect(envelope).connect(audio.destination);
    note.start(at);
    note.stop(at + 0.27);
  });
}

function setMode(next) {
  mode = next;
  game.dataset.mode = mode;
  const playing = mode === 'playing';
  element('menu').hidden = playing;
  start.hidden = mode === 'loading';
  element('hud').hidden = !playing && mode !== 'paused';
  element('controls').hidden = !playing;
  element('pause').hidden = !playing;
  if (!playing) {
    clearCue();
    water(false);
  }
  syncMusic();
}

function clearCue() {
  clearTimeout(noticeTimer);
  notice.textContent = '';
  notice.classList.remove('pop');
}

function cue(label) {
  clearCue();
  notice.textContent = label;
  notice.getBoundingClientRect();
  notice.classList.add('pop');
  noticeTimer = setTimeout(clearCue, 975);
}

function clock(value) {
  const remaining = Math.max(0, Math.ceil(value));
  return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
}

function updateHud({percent = 0, car = 1, total = 3, seconds = latestSeconds} = {}) {
  const clean = Math.min(100, Math.max(0, Math.round(percent)));
  latestSeconds = seconds;
  element('car').textContent = `${car} / ${total}`;
  element('time').textContent = clock(seconds);
  element('time').dataset.urgent = String(seconds <= 12);
  element('percent').textContent = `${clean}%`;
  element('meter').setAttribute('aria-valuenow', clean);
  element('fill').style.setProperty('--washed', clean / 100);
  if (mode !== 'playing') return;
  if (car !== lastCar) {
    lastCar = car;
    mark = 0;
    cue(car === total ? 'Последняя машина!' : 'Следующая машина!');
  }
  if (clean >= 85 && mark < 85) {
    mark = 85;
    cue('Почти блестит');
  } else if (clean >= 50 && mark < 50) {
    mark = 50;
    cue('Половина готова');
  }
  if (seconds <= 12 && !warned) {
    warned = true;
    cue('Мойка скоро закроется');
  }
}

function setMenu(title, message, action) {
  element('title').textContent = title;
  element('message').textContent = message;
  element('start-label').textContent = action;
}

function activateAudio() {
  soundActivated = true;
  if (!muted) primeEffects();
  syncMusic();
}

function startRound() {
  mark = 0;
  lastCar = 1;
  warned = false;
  if (music.readyState >= 1) music.currentTime = songStart;
  updateHud();
  setMode('playing');
  send('start');
}

function begin() {
  if (mode === 'error') {
    location.reload();
    return;
  }
  if (mode === 'paused') {
    setMode('playing');
    send('pause', {paused: false});
    return;
  }
  if (mode !== 'result') return;
  activateAudio();
  startRound();
}

function hold() {
  if (mode !== 'playing') return;
  send('pause', {paused: true});
  setMode('paused');
  setMenu('Пауза', 'Струя ждёт, машины тоже.', 'Продолжить');
}

function turn() {
  if (mode === 'playing') {
    activateAudio();
    send('turn');
  }
}

start.addEventListener('click', begin);
element('pause').addEventListener('click', hold);
element('turn').addEventListener('click', turn);
element('mute').addEventListener('click', () => {
  muted = !muted;
  if (muted) water(false);
  else activateAudio();
  element('mute').setAttribute('aria-pressed', String(muted));
  element('mute').setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
  syncMusic();
});
canvas.addEventListener('pointerdown', () => {
  if (mode !== 'playing') return;
  activateAudio();
  water(true);
});
canvas.addEventListener('pointerup', () => {
  if (mode === 'playing' && music.paused && !muted) activateAudio();
});
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  window.addEventListener(event, () => water(false), true);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hold();
});
window.addEventListener('keydown', event => {
  if (event.repeat || event.target instanceof HTMLButtonElement) return;
  if (event.code === 'Enter' && mode !== 'playing') begin();
  if (event.code === 'Escape') hold();
  if (event.code === 'KeyT') turn();
});
window.addEventListener('wash:ready', () => {
  startRound();
  if (document.hidden) hold();
});
window.addEventListener('wash:error', ({detail}) => {
  setMode('error');
  setMenu('Бокс закрыт', detail?.message || 'Мойка пока не загрузилась.', 'Попробовать снова');
});
window.addEventListener('wash:progress', ({detail}) => updateHud(detail));
window.addEventListener('wash:turned', () => water(false));
window.addEventListener('wash:clean', ({detail}) => {
  if (mode === 'playing') {
    water(false);
    cleanSound();
    cue(detail?.bonus ? `Машина чистая! +${detail.bonus} с` : 'Снова в доставку!');
  }
});
window.addEventListener('wash:result', ({detail}) => {
  if (mode !== 'playing') return;
  const {won, washed, total, seconds} = detail;
  setMode('result');
  const recordKey = 'ozon-wash-best-seconds-left';
  let best = 0;
  if (won) {
    try {
      best = Math.max(Number(localStorage.getItem(recordKey) || 0), Math.floor(seconds));
      localStorage.setItem(recordKey, String(best));
    } catch { /* The game works with storage disabled. */ }
  }
  const result = won
    ? `Все ${total} машины чистые. На таймере ${clock(seconds)}${best ? ` · рекорд ${clock(best)}` : ''}.`
    : `Мойка закрылась. Готово машин: ${washed} из ${total}.`;
  setMenu(won ? 'Чистая работа' : 'Время вышло', result, 'Ещё смена');
});
