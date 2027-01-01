// 🌸 FLOATING PETALS AND HEARTS

const petalsContainer = document.querySelector(".petals-container");

const decorations = ["🌸", "🌷", "💗", "🌹", "✨", "♡"];

function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML =
        decorations[Math.floor(Math.random() * decorations.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize = (15 + Math.random() * 20) + "px";

    petal.style.animationDuration = (7 + Math.random() * 10) + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 17000);
}

// Create floating decorations continuously

setInterval(createPetal, 500);


// ✨ MAGICAL MOUSE TRAIL

function createSparkle(x, y) {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = ["✨", "♡", "💗"][
        Math.floor(Math.random() * 3)
    ];

    sparkle.style.position = "fixed";
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize = "18px";
    sparkle.style.zIndex = "9999";

    document.body.appendChild(sparkle);

    sparkle.animate(
        [
            {
                opacity: 1,
                transform: "scale(1) translateY(0)"
            },
            {
                opacity: 0,
                transform: "scale(0.3) translateY(-35px)"
            }
        ],
        {
            duration: 900,
            easing: "ease-out"
        }
    );

    setTimeout(() => {
        sparkle.remove();
    }, 900);
}

// ✨ BRIGHT DESKTOP SPARKLE TRAIL

let lastSparkle = 0;

document.addEventListener("pointermove", (event) => {

    const now = Date.now();

    if (now - lastSparkle > 45) {

        const sparkle = document.createElement("div");

        sparkle.innerHTML = "✨";

        sparkle.style.position = "fixed";
        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";
        sparkle.style.fontSize = "25px";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "99999";
        sparkle.style.filter = "drop-shadow(0 0 8px #ff69b4)";

        document.body.appendChild(sparkle);

        sparkle.animate(
            [
                {
                    opacity: 1,
                    transform: "scale(1) translateY(0)"
                },
                {
                    opacity: 0,
                    transform: "scale(0) translateY(-45px)"
                }
            ],
            {
                duration: 1000,
                easing: "ease-out"
            }
        );

        setTimeout(() => sparkle.remove(), 1000);

        lastSparkle = now;
    }

});





// 📱 Mobile touch effect

document.addEventListener("touchstart", (event) => {

    const touch = event.touches[0];

    createSparkle(touch.clientX, touch.clientY);

});
// ❤️ ENTER THE LITTLE UNIVERSE

const enterButton = document.getElementById("enterButton");

const welcomeScreen = document.querySelector(".welcome-screen");

const birthdayScreen = document.getElementById("birthdayScreen");

enterButton.addEventListener("click", () => {

    // Fade out the welcome screen
    welcomeScreen.style.transition = "opacity 1.5s ease";
    welcomeScreen.style.opacity = "0";

    // Show birthday screen after the transition
    setTimeout(() => {

        welcomeScreen.style.display = "none";

        birthdayScreen.style.display = "flex";

    }, 1500);

});
