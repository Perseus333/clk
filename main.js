let time = 0;
let stopped = true;
let unfocused = false;
let startTime;
let timePrior = 0;
let intervalId;

document.addEventListener("DOMContentLoaded", function() {
    const m1 = document.getElementById("m1");
    const m2 = document.getElementById("m2");
    const s1 = document.getElementById("s1");
    const s2 = document.getElementById("s2");
    
    function updateClock() {
        timeSec = calcTime();
        updateContent(timeSec);
    }

    function calcTime() {
        if (!stopped) {
            time = timePrior + (performance.now() - startTime);
        }

        const timeSec = Math.floor(time / 1000);
        return timeSec;
    }

    function updateContent(timeSec) {
        const minutes = Math.floor(timeSec / 60);
        const seconds = Math.floor(timeSec % 60);

        const minStr = minutes < 10 ? "0" + minutes : String(minutes);
        const secStr = seconds < 10 ? "0" + seconds : String(seconds);

        if (!unfocused) {
            m1.textContent = minStr[0];
            m2.textContent = minStr[1];
            s1.textContent = secStr[0];
            s2.textContent = secStr[1];
            
            m1.classList.toggle("gray", minStr[0] === "0" && minutes < 10);
            m2.classList.toggle("gray", minStr[1] === "0" && minutes < 10);
            s1.classList.toggle("gray", secStr[0] === "0" && timeSec < 10);
            s2.classList.toggle("gray", secStr[1] === "0" && timeSec < 10);

            document.body.classList.toggle("paused", stopped);
        }

        document.title = unfocused ? `${minStr}:${secStr}` : "CLK";
    }

    function toggleClock() {
        stopped = !stopped;

        if (!stopped) {
            startTime = performance.now();
            intervalId = setInterval(updateClock, 1000);
            updateClock();
        } else {
            timePrior += performance.now() - startTime;
            clearInterval(intervalId);
            updateClock();
        }
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === " ") {
            toggleClock();
        }
    });

    document.addEventListener("click", () => {
        toggleClock();
    });

    document.addEventListener('visibilitychange', () => {
        unfocused = document.visibilityState === 'hidden';
    });

    updateClock();
});