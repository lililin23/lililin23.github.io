const clockButton = document.querySelector('#clockButton');
const breakButton = document.querySelector('#breakButton');
const statusText = document.querySelector('#statusText');
const statusPill = document.querySelector('#statusPill');
const toast = document.querySelector('#toast');
const workTime = document.querySelector('#workTime');
let working = true;
let onBreak = false;
let startAt = Date.now() - ((3 * 3600 + 42 * 60 + 18) * 1000);

function notify(message) { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
function tick() { if (!working || onBreak) return; const d = new Date(Date.now() - startAt); const h = String(d.getUTCHours()).padStart(2,'0'); const m = String(d.getUTCMinutes()).padStart(2,'0'); const s = String(d.getUTCSeconds()).padStart(2,'0'); workTime.innerHTML = `${h}:${m}<span>:${s}</span>`; }
setInterval(tick, 1000);
clockButton.addEventListener('click', () => {
  if (working) { working = false; onBreak = false; statusText.textContent = '退勤済み'; statusPill.classList.remove('breaking'); clockButton.innerHTML = '<span>↗</span> 出勤する'; breakButton.disabled = true; breakButton.style.opacity = '.45'; notify('本日の退勤を記録しました。おつかれさま！'); }
  else { working = true; startAt = Date.now(); statusText.textContent = '勤務中'; clockButton.innerHTML = '<span>↗</span> 退勤する'; breakButton.disabled = false; breakButton.style.opacity = '1'; notify('出勤を記録しました。今日もがんばろう！'); tick(); }
});
breakButton.addEventListener('click', () => { if (!working) return; onBreak = !onBreak; statusText.textContent = onBreak ? '休憩中' : '勤務中'; statusPill.classList.toggle('breaking', onBreak); breakButton.textContent = onBreak ? '☕ 休憩をおわる' : '☕ 休憩をはじめる'; notify(onBreak ? '休憩を開始しました。ゆっくりどうぞ。' : '勤務を再開しました！'); });
