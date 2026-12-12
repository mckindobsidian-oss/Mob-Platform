document.getElementById('year').textContent = new Date().getFullYear();

const preview = document.getElementById("workspace-preview");
if (preview && !preview.complete) {
  preview.classList.add("loading-preview");
  const finish = () => preview.classList.remove("loading-preview");
  preview.addEventListener("load", finish, { once: true });
  preview.addEventListener("error", finish, { once: true });
}
const play = document.querySelector('#play');
const time = document.querySelector('#time');
const label = document.querySelector('#status');
const duration = 25 * 60 * 1000;
let remaining = duration, end = 0, interval;
function draw(){
  const seconds = Math.ceil(remaining / 1000);
  time.textContent = [Math.floor(seconds/60), seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
  label.textContent = end ? 'Focusing' : !remaining ? 'Complete' : remaining < duration ? 'Paused' : 'Focus session';
  play.setAttribute('aria-label',end ? 'Pause timer' : remaining && remaining < duration ? 'Resume timer' : 'Start timer');
  play.querySelector('path').setAttribute('d',end ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4v16l13-8z');
}
function tick(){
  if(!end) return;
  remaining = Math.max(0,end-Date.now());
  if(!remaining){clearInterval(interval);end=0}
  draw();
}
play.onclick = () => {
  if(end){tick();clearInterval(interval);end=0}
  else{remaining ||= duration;end = Date.now()+remaining;interval=setInterval(tick,250)}
  draw();
};
document.querySelector('#reset').onclick = () => {
  clearInterval(interval);end=0;remaining=duration;draw();
};
document.addEventListener('visibilitychange',tick);
