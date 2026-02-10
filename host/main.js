const statusEl = document.getElementById('status');
const statusDot = document.getElementById('status-dot');

const connectBtn = document.getElementById('connect');
const startBtn = document.getElementById('start-monitor');
const stopBtn = document.getElementById('stop-monitor');

const gainInput = document.getElementById('gain');
const bassInput = document.getElementById('bass');
const trebleInput = document.getElementById('treble');
const autotuneInput = document.getElementById('autotune');

const gainValue = document.getElementById('gain-value');
const bassValue = document.getElementById('bass-value');
const trebleValue = document.getElementById('treble-value');
const autotuneValue = document.getElementById('autotune-value');

let ws;
let audioContext;
let gainNode;
let bassNode;
let trebleNode;

const setStatus = (msg, mode = 'idle') => {
  statusEl.textContent = msg;
  statusDot.classList.remove('online', 'warn');
  if (mode === 'online') statusDot.classList.add('online');
  if (mode === 'warn') statusDot.classList.add('warn');
};

const bindRangeDisplays = () => {
  gainValue.textContent = `${Number(gainInput.value).toFixed(2)}x`;
  bassValue.textContent = `${Number(bassInput.value)} dB`;
  trebleValue.textContent = `${Number(trebleInput.value)} dB`;
  autotuneValue.textContent = `${Math.round(Number(autotuneInput.value) * 100)}%`;
};

bindRangeDisplays();

connectBtn.onclick = () => {
  ws = new WebSocket('ws://localhost:8080');
  ws.onopen = () => setStatus('Signaling connected', 'online');
  ws.onmessage = (event) => setStatus(`Signal: ${event.data}`, 'online');
  ws.onerror = () => setStatus('Signaling error', 'warn');
  ws.onclose = () => setStatus('Signaling disconnected', 'idle');
};

startBtn.onclick = async () => {
  try {
    audioContext = new AudioContext({ latencyHint: 'interactive' });
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const source = audioContext.createMediaStreamSource(stream);
    gainNode = audioContext.createGain();
    bassNode = audioContext.createBiquadFilter();
    bassNode.type = 'lowshelf';
    bassNode.frequency.value = 220;
    trebleNode = audioContext.createBiquadFilter();
    trebleNode.type = 'highshelf';
    trebleNode.frequency.value = 3200;

    source.connect(bassNode).connect(trebleNode).connect(gainNode).connect(audioContext.destination);

    gainNode.gain.value = Number(gainInput.value);
    bassNode.gain.value = Number(bassInput.value);
    trebleNode.gain.value = Number(trebleInput.value);

    setStatus('Monitoring live mic (WebRTC phone input next)', 'online');
  } catch (error) {
    setStatus('Mic permission denied or unavailable', 'warn');
    console.error(error);
  }
};

stopBtn.onclick = async () => {
  if (audioContext) await audioContext.close();
  audioContext = null;
  setStatus('Monitor stopped', 'idle');
};

gainInput.oninput = () => {
  bindRangeDisplays();
  if (gainNode) gainNode.gain.value = Number(gainInput.value);
};

bassInput.oninput = () => {
  bindRangeDisplays();
  if (bassNode) bassNode.gain.value = Number(bassInput.value);
};

trebleInput.oninput = () => {
  bindRangeDisplays();
  if (trebleNode) trebleNode.gain.value = Number(trebleInput.value);
};

autotuneInput.oninput = bindRangeDisplays;
