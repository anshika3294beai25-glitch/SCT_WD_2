const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const lapList = document.getElementById("lapList");

const totalLaps = document.getElementById("totalLaps");
const latestLap = document.getElementById("latestLap");
const statusText = document.getElementById("status");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCounter = 0;

/* Format Time */
function formatTime(milliseconds) {

    const hours = Math.floor(milliseconds / 3600000);

    const minutes = Math.floor(
        (milliseconds % 3600000) / 60000
    );

    const seconds = Math.floor(
        (milliseconds % 60000) / 1000
    );

    const ms = milliseconds % 1000;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(ms).padStart(3, "0")
    );
}

/* Update Stopwatch */
function updateDisplay() {

    elapsedTime = Date.now() - startTime;

    display.textContent = formatTime(elapsedTime);
}

/* Start */
startBtn.addEventListener("click", () => {

    if (running) return;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(updateDisplay, 10);

    running = true;

    statusText.textContent = "Running";
});

/* Pause */
pauseBtn.addEventListener("click", () => {

    if (!running) return;

    clearInterval(timerInterval);

    running = false;

    statusText.textContent = "Paused";
});

/* Reset */
resetBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    running = false;
    elapsedTime = 0;
    lapCounter = 0;

    display.textContent = "00:00:00:000";

    lapList.innerHTML = "";

    totalLaps.textContent = "0";
    latestLap.textContent = "--";
    statusText.textContent = "Stopped";
});

/* Lap */
lapBtn.addEventListener("click", () => {

    if (!running) {
        alert("Start the stopwatch first!");
        return;
    }

    lapCounter++;

    const lapTime = formatTime(elapsedTime);

    const lapItem = document.createElement("li");

    lapItem.innerHTML = `
        <span>Lap ${lapCounter}</span>
        <span>${lapTime}</span>
    `;

    lapItem.style.display = "flex";
    lapItem.style.justifyContent = "space-between";
    lapItem.style.alignItems = "center";

    lapList.prepend(lapItem);

    totalLaps.textContent = lapCounter;

    latestLap.textContent = lapTime;
});