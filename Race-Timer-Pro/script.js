// =========================
// DOM ELEMENTS
// =========================

const mainTime = document.getElementById("mainTime");
const milliTime = document.getElementById("milliTime");

const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const lapList = document.getElementById("lapList");

const fastestLap = document.getElementById("fastestLap");
const slowestLap = document.getElementById("slowestLap");
const averageLap = document.getElementById("averageLap");
const totalLaps = document.getElementById("totalLaps");

const statusText = document.getElementById("status");

// =========================
// VARIABLES
// =========================

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;

let lapTimes = [];
let previousLapTime = 0;

// =========================
// FORMAT TIME
// =========================

function formatTime(milliseconds) {

    const hours =
        Math.floor(milliseconds / 3600000);

    const minutes =
        Math.floor((milliseconds % 3600000) / 60000);

    const seconds =
        Math.floor((milliseconds % 60000) / 1000);

    const millis =
        milliseconds % 1000;

    return {
        main:
            String(hours).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0"),

        milli:
            String(millis).padStart(3, "0")
    };
}

// =========================
// UPDATE DISPLAY
// =========================

function updateDisplay() {

    const formatted =
        formatTime(elapsedTime);

    mainTime.textContent =
        formatted.main;

    milliTime.textContent =
        formatted.milli;
}

// =========================
// START / PAUSE
// =========================

function startPauseTimer() {

    if (!running) {

        startTime =
            Date.now() - elapsedTime;

        timerInterval =
            setInterval(() => {

                elapsedTime =
                    Date.now() - startTime;

                updateDisplay();

            }, 10);

        running = true;

        startBtn.innerHTML =
            "⏸ Pause";

        statusText.innerHTML =
            "🟢 RUNNING";
    }

    else {

        clearInterval(timerInterval);

        running = false;

        startBtn.innerHTML =
            "▶ Start";

        statusText.innerHTML =
            "🟡 PAUSED";
    }
}

// =========================
// ADD LAP
// =========================

function addLap() {

    if (!running) return;

    const lapDuration =
        elapsedTime - previousLapTime;

    previousLapTime =
        elapsedTime;

    lapTimes.push(lapDuration);

    updateAnalytics();
}

// =========================
// ANALYTICS
// =========================

function updateAnalytics() {

    lapList.innerHTML = "";

    if (lapTimes.length === 0)
        return;

    const fastest =
        Math.min(...lapTimes);

    const slowest =
        Math.max(...lapTimes);

    const average =
        lapTimes.reduce(
            (a, b) => a + b,
            0
        ) / lapTimes.length;

    fastestLap.textContent =
        formatFullTime(fastest);

    slowestLap.textContent =
        formatFullTime(slowest);

    averageLap.textContent =
        formatFullTime(Math.floor(average));

    totalLaps.textContent =
        lapTimes.length;

    lapTimes.forEach((lap, index) => {

        const li =
            document.createElement("li");

        let badge = "";

        if (
            lap === fastest &&
            lapTimes.length > 1
        ) {
            badge =
                " ⭐ Fastest";
        }

        if (
            lap === slowest &&
            lapTimes.length > 1
        ) {
            badge =
                " 🐢 Slowest";
        }

        li.innerHTML = `
            <strong>Lap ${index + 1}</strong>
            <br>
            ${formatFullTime(lap)}
            ${badge}
        `;

        if (
            lap === fastest &&
            lapTimes.length > 1
        ) {
            li.classList.add("fastest");
        }

        if (
            lap === slowest &&
            lapTimes.length > 1
        ) {
            li.classList.add("slowest");
        }

        lapList.prepend(li);
    });
}

// =========================
// FORMAT FULL TIME
// =========================

function formatFullTime(ms) {

    const formatted =
        formatTime(ms);

    return (
        formatted.main +
        "." +
        formatted.milli
    );
}

// =========================
// RESET TIMER
// =========================

function resetTimer() {

    clearInterval(timerInterval);

    running = false;

    elapsedTime = 0;

    previousLapTime = 0;

    lapTimes = [];

    updateDisplay();

    lapList.innerHTML = "";

    fastestLap.textContent = "--";
    slowestLap.textContent = "--";
    averageLap.textContent = "--";
    totalLaps.textContent = "0";

    statusText.innerHTML =
        "🔵 READY";

    startBtn.innerHTML =
        "▶ Start";
}

// =========================
// KEYBOARD SHORTCUTS
// =========================

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.code === "Space"
        ) {

            event.preventDefault();

            startPauseTimer();
        }

        if (
            event.key === "l" ||
            event.key === "L"
        ) {

            addLap();
        }

        if (
            event.key === "r" ||
            event.key === "R"
        ) {

            resetTimer();
        }
    }
);

// =========================
// BUTTON EVENTS
// =========================

startBtn.addEventListener(
    "click",
    startPauseTimer
);

lapBtn.addEventListener(
    "click",
    addLap
);

resetBtn.addEventListener(
    "click",
    resetTimer
);

// =========================
// INITIALIZE
// =========================

updateDisplay();