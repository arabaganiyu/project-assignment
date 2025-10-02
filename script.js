let timer;
let seconds = 0;
let running = false;

function updateDisplay() {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  document.getElementById("time").textContent = `${hrs}:${mins}:${secs}`;
}

document.getElementById("startStop").addEventListener("click", () => {
  if (running) {
    clearInterval(timer);
  } else {
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
  running = !running;
});

// Optional: Reset when clicking the label (like "CLEAR")
document.querySelector(".label").addEventListener("click", () => {
  clearInterval(timer);
  seconds = 0;
  running = false;
  updateDisplay();
});
