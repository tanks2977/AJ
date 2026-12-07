// Selecting elements from the DOM
const text = document.getElementById("main-text");
const noButton = document.getElementById("no-button");
const yesButton = document.getElementById("yes-button");
const container = document.getElementById("main-container");
const celebrationSong = document.getElementById("celebration-song");

let step = 0;

function hideButtons() {
    noButton.style.display = "none";
    yesButton.style.display = "none";
}

function resetNoButton() {
    noButton.style.position = "";
    noButton.style.left = "";
    noButton.style.top = "";
    noButton.style.transform = "";
}

function moveNoButtonAway() {
    if (step !== 4) return;

    const pad = 12;
    const maxX = Math.max(pad, container.clientWidth - noButton.offsetWidth - pad);
    const maxY = Math.max(pad, container.clientHeight - noButton.offsetHeight - pad);

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noButton.style.position = "absolute";
    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;
}

// Each press of the "Yes" button advances to the next step
yesButton.addEventListener("click", () => {
    resetNoButton();

    if (step === 0) {
        text.textContent = "Are you AJ?";
        yesButton.textContent = "Yes";
        noButton.textContent = "No";
        step = 1;
    } else if (step === 1) {
        text.textContent = "Really?";
        yesButton.textContent = "Yess";
        noButton.textContent = "No";
        step = 2;
    } else if (step === 2) {
        text.textContent = "You Like You";
        yesButton.textContent = "me too!";
        noButton.textContent = "Whatever";
        step = 3;
    } else if (step === 3) {
        text.textContent = "Will You Be My Girlfriend?";
        yesButton.textContent = "Yes!";
        noButton.textContent = "No!";
        step = 4;
    } else if (step === 4) {
        text.textContent = "Congratulations! You Are Now My Girlfriend!";
        hideButtons();

        if (celebrationSong) {
            celebrationSong.currentTime = 0;
            celebrationSong.play().catch((err) => {
            console.warn("Audio playback failed:", err);
            });
        }
    }
});

// Dodge on desktop hover and mobile touch/focus only on the final step
noButton.addEventListener("mouseenter", moveNoButtonAway);
noButton.addEventListener("touchstart", (e) => {
    if (step === 4) {
        e.preventDefault();
        moveNoButtonAway();
    }
}, { passive: false });
noButton.addEventListener("focus", moveNoButtonAway);

// Pressing "No" ends it on earlier steps (or if somehow clicked on step 4)
noButton.addEventListener("click", () => {
    if (step === 4) {
        moveNoButtonAway();
        return;
    }
    text.textContent = "Get out of here!";
    hideButtons();
});