let mili = 0;
let sec = 0;
let isStart = false;
let timerInterval;
function startTimer() {
  if (isStart) {
    return;
  }
  timerInterval = setInterval(updateTimer, 10);
  isStart = true;
}

function updateTimer() {
  if (sec == 999 && mili == 59) {
    stopTimer();
    return;
  }

  mili += 1;
  if (mili >= 100) {
    mili = 0;
    sec++;
  }

  renderTimer();
}

function stopTimer() {
  clearInterval(timerInterval);
  isStart = false;
}

function resetTimer() {
  stopTimer();
  mili = 0;
  sec = 0;
  renderTimer();
}

function renderTimer() {
  document.getElementById("mili").innerText = padNumber(mili, 2);
  document.getElementById("sec").innerText = padNumber(sec, 3);
}

function padNumber(num, lengh) {
  return num.toString().padStart(lengh, "0");
}

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("stop").addEventListener("click", stopTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
