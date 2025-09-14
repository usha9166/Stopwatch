let startTime, interval, elapsed = 0, isRunning = false;
let lapCount = 1;

const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

startBtn.onclick = () => {
  if (!isRunning) {
    startTime = Date.now() - elapsed;
    interval = setInterval(updateTime, 1000);
    isRunning = true;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resetBtn.disabled = false;
    lapBtn.disabled = false;
  }
};

pauseBtn.onclick = () => {
  if (isRunning) {
    clearInterval(interval);
    elapsed = Date.now() - startTime;
    isRunning = false;
    pauseBtn.textContent = "Resume";
    lapBtn.disabled = true;
  } else {
    startTime = Date.now() - elapsed;
    interval = setInterval(updateTime, 1000);
    isRunning = true;
    pauseBtn.textContent = "Pause";
    lapBtn.disabled = false;
  }
};

resetBtn.onclick = () => {
  clearInterval(interval);
  timeDisplay.textContent = "00:00:00";
  elapsed = 0;
  isRunning = false;
  lapCount = 1;
  laps.innerHTML = "";

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resetBtn.disabled = true;
  lapBtn.disabled = true;
  pauseBtn.textContent = "Pause";
};

lapBtn.onclick = () => {
  if (isRunning) {
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount++}: ${timeDisplay.textContent}`;
    laps.appendChild(li);
  }
};

function updateTime() {
  elapsed = Date.now() - startTime;
  const hours = Math.floor(elapsed / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);

  timeDisplay.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(n) {
  return n < 10 ? "0" + n : n;
}
