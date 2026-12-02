const DURATION = 3000; // 3 seconds in ms
const display = document.getElementById('display');
const bar = document.getElementById('bar');
const startBtn = document.getElementById('startBtn');
const abortBtn = document.getElementById('abortBtn');
const status = document.getElementById('status');
let intervalId = null;
let endTime = 0;
function reset(message) {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.disabled = false;
  abortBtn.disabled = true;
  status.textContent = message;
}
startBtn.addEventListener('click', () => {
  endTime = Date.now() + DURATION;
  startBtn.disabled = true;
  abortBtn.disabled = false;
  status.textContent = 'Running...';
  intervalId = setInterval(() => {
    const remaining = endTime - Date.now();
    if (remaining <= 0) {
      display.textContent = '0.0';
      bar.style.width = '100%';
      reset('Done!');
      // put your "timer finished" code here
    } else {
      display.textContent = (remaining / 1000).toFixed(1);
      bar.style.width = ((DURATION - remaining) / DURATION * 100) + '%';
    }
  }, 50);
});
abortBtn.addEventListener('click', () => {
  display.textContent = (DURATION / 1000).toFixed(1);
  bar.style.width = '0%';
  reset('Aborted');
  // put your "timer aborted" code here
});
