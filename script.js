
/* =========================================
   FOREVER US - JAVASCRIPT
   Romantic Anniversary Experience
========================================= */

// =========================================
// 1. LOVE COUNTER CONFIGURATION
// =========================================

// IMPORTANT:
// Replace this with your actual anniversary date.
// Format: YYYY-MM-DDTHH:MM:SS
// Example: "2025-06-15T00:00:00"

const anniversaryDate = new Date("2022-10-12T00:00:00").getTime();

function updateLoveCounter() {

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");

    if (!anniversaryDate) {
        daysElement.textContent = "--";
        hoursElement.textContent = "--";
        minutesElement.textContent = "--";
        return;
    }

    const startDate = new Date(anniversaryDate);
    const now = new Date();

    if (isNaN(startDate.getTime()) || startDate > now) {
        daysElement.textContent = "--";
        hoursElement.textContent = "--";
        minutesElement.textContent = "--";
        return;
    }

    const difference = now - startDate;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    daysElement.textContent = days.toLocaleString("en-US");
    hoursElement.textContent = hours.toString().padStart(2, "0");
    minutesElement.textContent = minutes.toString().padStart(2, "0");
}

updateLoveCounter();
setInterval(updateLoveCounter, 60000);


// =========================================
// 2. LOVE LETTER POPUP
// =========================================

const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const letterModal = document.getElementById("letterModal");

openLetter.addEventListener("click", () => {
    letterModal.classList.add("active");
    document.body.style.overflow = "hidden";
});

closeLetter.addEventListener("click", () => {
    letterModal.classList.remove("active");
    document.body.style.overflow = "";
});

// Close popup when clicking outside the letter

letterModal.addEventListener("click", (event) => {

    if (event.target === letterModal) {
        letterModal.classList.remove("active");
        document.body.style.overflow = "";
    }

});

// Close popup using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        letterModal.classList.remove("active");
        document.body.style.overflow = "";
    }

});


// =========================================
// 3. FLOATING HEART ANIMATION
// =========================================

const heartsContainer = document.getElementById("floatingHearts");

const heartSymbols = ["♡", "♥", "💜", "💗"];

function createFloatingHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 18 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 5 + 7) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);

}

// Create a new heart every 900 milliseconds

setInterval(createFloatingHeart, 900);


// =========================================
// 4. SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    observer.observe(element);
});


// =========================================
// 5. FINAL ANNIVERSARY SURPRISE
// =========================================

const surpriseButton = document.getElementById("surpriseBtn");

const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {

    surpriseMessage.textContent =
        "No matter where life takes us, my heart will always choose you. I love you, today and forever! 💜";

    surpriseButton.textContent = "Forever Yours ♡";

    // Create extra hearts for the surprise

    for (let i = 0; i < 15; i++) {
        setTimeout(createFloatingHeart, i * 150);
    }

    surpriseButton.disabled = true;

});


// =========================================
// 6. BACKGROUND MUSIC CONTROL
// =========================================

// Add your music file as music.mp3
// inside the Forever-Us project folder.

const musicToggle = document.getElementById("musicToggle");

const backgroundMusic = new Audio("assets/music.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;

musicToggle.addEventListener("click", async () => {

    if (backgroundMusic.paused) {

        try {

            await backgroundMusic.play();

            musicToggle.textContent = "♫ Pause Music";

        } catch (error) {

            musicToggle.textContent = "♫ Add music.mp3";

            console.log("Please add music.mp3 to your project folder.");

        }

    } else {

        backgroundMusic.pause();

        musicToggle.textContent = "♫ Play Music";

    }

});


// =========================================
// 7. CONSOLE MESSAGE
// =========================================

console.log(
    "%c Made with Love ♡ Forever Us ",
    "background: linear-gradient(90deg, #c9a7ff, #a9d9ff); color: #5735a4; font-size: 18px; padding: 12px; border-radius: 10px;"
);
