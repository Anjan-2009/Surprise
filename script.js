// =========================
// INTRO SCREEN
// =========================

const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");

if (enterBtn && intro) {
    enterBtn.addEventListener("click", () => {
        intro.classList.add("hide");

        setTimeout(() => {
            intro.style.display = "none";
        }, 1000);
    });
}

// =========================
// MEMORY DATA
// =========================

const memories = [
    {
        title: "A Beautiful Beginning ❤️",
        text: "Every love story is beautiful, but ours is my favorite. The day you came into my life, everything became brighter. And when you clicked this photo with me in the farewell I was happy and I want more picture of us in a same framee."
    },
    {
        title: "Our Favorite Memories 🌸",
        text: "Some memories are not stored in photographs but in the heart. Every laugh and every adventure with you is priceless."
    },
    {
        title: "You Are My Happiness ✨",
        text: "Thank you for being my comfort, my peace, and one of the best parts of my life. Thank you so much for what you have done for me so far and till now. I'm really happy to have you in my life."
    },
    {
        title: "Happy Birthday 🎂",
        text: "May your day be filled with smiles, surprises, happiness, and endless love. Happy Birthday!"
    }
];

// =========================
// POPUP
// =========================

const photos = document.querySelectorAll(".photo");
const popup = document.getElementById("memoryPopup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");

photos.forEach((photo, index) => {
    photo.addEventListener("click", () => {
        popupTitle.textContent = memories[index].title;
        popupText.textContent = memories[index].text;
        popup.classList.add("show");
    });
});

if (closePopup) {
    closePopup.addEventListener("click", () => {
        popup.classList.remove("show");
    });
}

if (popup) {
    popup.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.classList.remove("show");
        }
    });
}

// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach((element) => {
        const top = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// =========================
// PHOTO ENTRANCE
// =========================

photos.forEach((photo, index) => {
    photo.style.opacity = "0";
    photo.style.transform = "translateY(50px)";

    setTimeout(() => {
        photo.style.transition = "all 1s ease";
        photo.style.opacity = "1";
        photo.style.transform = "translateY(0)";
    }, 500 + index * 300);
});

// =========================
// PARTICLES
// =========================

const particleContainer = document.getElementById("particles");

function createParticle() {
    if (!particleContainer) return;

    const particle = document.createElement("span");

    particle.style.position = "absolute";
    particle.style.width = "4px";
    particle.style.height = "4px";
    particle.style.borderRadius = "50%";
    particle.style.background = "white";

    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.top = window.innerHeight + "px";

    particleContainer.appendChild(particle);

    const duration = Math.random() * 4000 + 3000;

    particle.animate(
        [
            {
                transform: "translateY(0)",
                opacity: 1
            },
            {
                transform: `translateY(-${window.innerHeight + 200}px)`,
                opacity: 0
            }
        ],
        {
            duration: duration,
            easing: "linear"
        }
    );

    setTimeout(() => {
        particle.remove();
    }, duration);
}

setInterval(createParticle, 300);

// =========================
// 3D PAGE EFFECT
// =========================

const pages = document.querySelectorAll(".page");

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    pages.forEach((page) => {
        page.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

});

// =========================
// HERO FLOAT
// =========================

const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {

    let count = 0;

    setInterval(() => {

        count += 0.05;

        heroTitle.style.transform =
            `translateY(${Math.sin(count) * 8}px)`;

    }, 20);

}