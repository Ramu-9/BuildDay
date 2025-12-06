const minInput = document.getElementById("minInput");
const secInput = document.getElementById("secInput");
const startBtn = document.getElementById("startBtn");
const display = document.getElementById("display");

const beep = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");

let timer;

startBtn.addEventListener("click", () => {

    let minutes = Number(minInput.value) || 0;
    let seconds = Number(secInput.value) || 0;
    let totalSeconds = minutes * 60 + seconds;

    if (totalSeconds <= 0) {
        alert("Enter valid time");
        return;
    }

    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }

    clearInterval(timer);

    display.textContent = "Time: " + totalSeconds;

    timer = setInterval(() => {

        totalSeconds--;

        display.textContent = "Time: " + totalSeconds;

        if (totalSeconds === 0) {

            clearInterval(timer);

            beep.play();

            if (Notification.permission === "granted") {
                new Notification("⏰ Timer finished!");
            }

            display.textContent = "Time's up!";
        }

    }, 1000);
});
