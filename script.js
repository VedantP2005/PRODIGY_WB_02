let timer = null;
let seconds = 0;
let minutes = 0;
let hours = 0;
let lapCount = 0;

/* START */
function startStopwatch() {
    if (timer !== null) return;

    timer = setInterval(() => {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();
    }, 1000);
}

/* PAUSE */
function pauseStopwatch() {
    clearInterval(timer);
    timer = null;
}

/* RESET */
function resetStopwatch() {
    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;
    lapCount = 0;

    document.getElementById("laps").innerHTML = "";
    updateDisplay();
}

/* LAP */
function lapTime() {
    // Lap only works when stopwatch is running
    if (timer === null) return;

    lapCount++;

    const lap = document.createElement("li");
    lap.innerText = `Lap ${lapCount} : ${document.getElementById("display").innerText}`;

    document.getElementById("laps").appendChild(lap);
}

/* UPDATE DISPLAY */
function updateDisplay() {
    const h = String(hours).padStart(2, "0");
    const m = String(minutes).padStart(2, "0");
    const s = String(seconds).padStart(2, "0");

    document.getElementById("display").innerText = `${h}:${m}:${s}`;
}
