let sessionLength = 25;
let breakLength = 5;
let isRunning = false;
let isBreak = false;
let interval;
let timeRemaining = sessionLength * 60;

const sessionDisplay = document.getElementById("session-length");
const breakDisplay = document.getElementById("break-length");
const timer = document.getElementById("timer");
const startBtn = document.getElementById("start-pause");
const resetBtn = document.getElementById("reset");
const statusText = document.getElementById("status");

function updateTimerDisplay() {
  const minutes = Math.floor(timeRemaining / 60).toString().padStart(2, "0");
  const seconds = (timeRemaining % 60).toString().padStart(2, "0");
  timer.textContent = `${minutes}:${seconds}`;
}

function toggleControls(disable) {
  document.querySelectorAll("button").forEach(btn => {
    if (!btn.id.includes("start") && !btn.id.includes("reset"))
      btn.disabled = disable;
  });
}

function countdown() {
  if (timeRemaining > 0) {
    timeRemaining--;
    updateTimerDisplay();
  } else {
    isBreak = !isBreak;
    statusText.textContent = isBreak ? "Break!" : "Session 1";
    timeRemaining = (isBreak ? breakLength : sessionLength) * 60;
  }
}

function startPauseTimer() {
  if (isRunning) {
    clearInterval(interval);
    startBtn.textContent = "Start";
  } else {
    interval = setInterval(countdown, 1000);
    startBtn.textContent = "Pause";
    toggleControls(true);
  }
  isRunning = !isRunning;
}

function resetTimer() {
  clearInterval(interval);
  isRunning = false;
  isBreak = false;
  sessionLength = 25;
  breakLength = 5;
  sessionDisplay.textContent = sessionLength;
  breakDisplay.textContent = breakLength;
  timeRemaining = sessionLength * 60;
  updateTimerDisplay();
  startBtn.textContent = "Start";
  statusText.textContent = "Session 1";
  toggleControls(false);
}

// Event listeners
document.getElementById("session-increment").onclick = () => {
  if (!isRunning && sessionLength < 60) {
    sessionLength++;
    sessionDisplay.textContent = sessionLength;
    timeRemaining = sessionLength * 60;
    updateTimerDisplay();
  }
};

document.getElementById("session-decrement").onclick = () => {
  if (!isRunning && sessionLength > 1) {
    sessionLength--;
    sessionDisplay.textContent = sessionLength;
    timeRemaining = sessionLength * 60;
    updateTimerDisplay();
  }
};

document.getElementById("break-increment").onclick = () => {
  if (!isRunning && breakLength < 60) {
    breakLength++;
    breakDisplay.textContent = breakLength;
  }
};

document.getElementById("break-decrement").onclick = () => {
  if (!isRunning && breakLength > 1) {
    breakLength--;
    breakDisplay.textContent = breakLength;
  }
};

startBtn.onclick = startPauseTimer;
resetBtn.onclick = resetTimer;

updateTimerDisplay(); // Initial display
