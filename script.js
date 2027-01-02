// ==========================================
// 🐼 SNEHA'S LITTLE UNIVERSE
// Complete Interactive JavaScript
// ==========================================


// ==========================================
// 1. FLOATING FLOWERS, HEARTS AND PETALS
// ==========================================

const petalsContainer = document.querySelector(".petals-container");

const decorations = [
    "🌸",
    "🌷",
    "💗",
    "🌹",
    "✨",
    "♡",
    "💕",
    "🌺"
];

function createPetal() {

    if (!petalsContainer) return;

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (15 + Math.random() * 20) + "px";

    petal.style.animationDuration =
        (7 + Math.random() * 10) + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 18000);

}


// Continuously create floating decorations

setInterval(createPetal, 500);


// Create a few decorations immediately

for (let i = 0; i < 8; i++) {
    setTimeout(createPetal, i * 250);
}



// ==========================================
// 2. MAGICAL HEART AND SPARKLE TRAIL
// ==========================================

let trailCounter = 0;

const trailSymbols = [
    "💗",
    "✨",
    "💕",
    "✨",
    "♡",
    "✨",
    "💖",
    "✨"
];


function createSparkle(x, y) {

    const sparkle = document.createElement("div");

    sparkle.textContent =
        trailSymbols[trailCounter % trailSymbols.length];

    trailCounter++;

    sparkle.style.position = "fixed";

    sparkle.style.left = x + "px";

    sparkle.style.top = y + "px";

    sparkle.style.pointerEvents = "none";

    sparkle.style.fontSize = "25px";

    sparkle.style.zIndex = "99999";

    sparkle.style.userSelect = "none";

    sparkle.style.filter =
        "drop-shadow(0 0 8px #ff69b4)";

    document.body.appendChild(sparkle);


    sparkle.animate(
        [
            {
                opacity: 1,
                transform: "scale(1) translateY(0)"
            },

            {
                opacity: 0,
                transform: "scale(0.2) translateY(-45px)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out"
        }
    );


    setTimeout(() => {
        sparkle.remove();
    }, 1000);

}



// Desktop mouse interaction

let lastSparkleTime = 0;

document.addEventListener("pointermove", (event) => {

    // Ignore touch movement here.
    // Mobile touch is handled separately.

    if (event.pointerType === "touch") return;

    const currentTime = Date.now();

    if (currentTime - lastSparkleTime > 65) {

        createSparkle(
            event.clientX,
            event.clientY
        );

        lastSparkleTime = currentTime;

    }

});



// ==========================================
// 3. MOBILE TOUCH SPARKLES
// ==========================================

document.addEventListener("touchstart", (event) => {

    const touch = event.touches[0];

    if (!touch) return;

    createSparkle(
        touch.clientX,
        touch.clientY
    );

});



// ==========================================
// 4. ENTER THE LITTLE UNIVERSE
// ==========================================

const enterButton =
    document.getElementById("enterButton");

const welcomeScreen =
    document.querySelector(".welcome-screen");

const birthdayScreen =
    document.getElementById("birthdayScreen");
const flowerGarden=
    document.getElementById("flowerGarden");



if (
    enterButton &&
    welcomeScreen &&
    birthdayScreen
) {

    enterButton.addEventListener("click", function () {

        // Prevent repeated clicks

        enterButton.disabled = true;


        // Begin welcome screen fade-out

        welcomeScreen.style.transition =
            "opacity 1.5s ease";

        welcomeScreen.style.opacity = "0";


        // Reveal birthday screen

        setTimeout(() => {

            welcomeScreen.style.display = "none";

            birthdayScreen.style.display = "flex";
            flowerGarden.style.display="block";
            birthdayScreen.style.position = "relative";
            birthdayScreen.style.inset = "auto";

            birthdayScreen.style.opacity = "0";

            birthdayScreen.style.transition =
                "opacity 1.5s ease";


            // Allow the browser to apply the initial state

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    birthdayScreen.style.opacity = "1";

                });

            });

        }, 1500);

    });

} else {

    console.error(
        "Website error: Welcome screen, birthday screen or ENTER button is missing."
    );

}



// ==========================================
// ❤️ END OF SNEHA'S LITTLE UNIVERSE
// ==========================================
// 🎂 MAKE A WISH INTERACTION

const wishButton = document.getElementById("wishButton");
const wishMessage = document.getElementById("wishMessage");
const confettiContainer = document.getElementById("confetti-container");

if (wishButton && wishMessage && confettiContainer) {

    wishButton.addEventListener("click", function () {

        // Blow out the candles
        document.querySelectorAll(".flame").forEach(flame => {
            flame.style.display = "none";
        });

        // Reveal the birthday wish
        wishMessage.style.display = "block";

        // Change button text
        wishButton.textContent = "YOUR WISH IS SENT! 💗";
        wishButton.disabled = true;

        // Create magical confetti
        const confettiSymbols = ["💗", "🌸", "✨", "💕", "🌹", "🎉"];

        for (let i = 0; i < 80; i++) {

            const piece = document.createElement("div");

            piece.textContent =
                confettiSymbols[Math.floor(Math.random() * confettiSymbols.length)];

            piece.style.position = "absolute";
            piece.style.left = Math.random() * 100 + "vw";
            piece.style.top = "-30px";
            piece.style.fontSize = (15 + Math.random() * 20) + "px";

            confettiContainer.appendChild(piece);

            piece.animate(
                [
                    { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                    {
                        transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 3000 + Math.random() * 3000,
                    easing: "ease-in"
                }
            );

            setTimeout(() => piece.remove(), 6500);
        }

    });

}
// 🌷 MAGICAL FLOWER INTERACTIONS

const flowerItems = document.querySelectorAll(".flower-item");
const flowerMessage = document.getElementById("flowerMessage");

flowerItems.forEach(function(flower) {
    flower.addEventListener("click", function() {

        const message = flower.getAttribute("data-message");

        flowerMessage.textContent = message;
        flowerMessage.style.display = "block";

        flowerItems.forEach(function(item) {
            item.classList.remove("selected-flower");
        });

        flower.classList.add("selected-flower");

        flowerMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });
});
// 🦋 CREATE MAGICAL FLOATING BUTTERFLIES

const butterflyContainer = document.getElementById("butterflyContainer");

if (butterflyContainer) {
    const butterflyPositions = [
        { left: "10%", top: "15%" },
        { left: "75%", top: "20%" },
        { left: "25%", top: "65%" },
        { left: "85%", top: "70%" },
        { left: "50%", top: "40%" }
    ];

    butterflyPositions.forEach(function(position, index) {
        const butterfly = document.createElement("div");

        butterfly.classList.add("butterfly");
        butterfly.textContent = "🦋";

        butterfly.style.left = position.left;
        butterfly.style.top = position.top;
        butterfly.style.animationDelay = (index * 2) + "s";

        butterflyContainer.appendChild(butterfly);
    });
}
// ✨ CREATE MAGICAL FIREFLIES

const garden = document.getElementById("flowerGarden");

if (garden) {
    for (let i = 0; i < 25; i++) {
        const firefly = document.createElement("div");

        firefly.classList.add("firefly");

        firefly.style.left = Math.random() * 95 + "%";
        firefly.style.top = Math.random() * 95 + "%";

        firefly.style.animationDelay = Math.random() * 6 + "s";
        firefly.style.animationDuration = (5 + Math.random() * 5) + "s";

        garden.appendChild(firefly);
    }
}
// ✨ CREATE MAGICAL GARDEN SPARKLES

const sparkleGarden = document.getElementById("flowerGarden");

if (sparkleGarden) {
    for (let i = 0; i < 35; i++) {
        const sparkle = document.createElement("div");

        sparkle.classList.add("garden-sparkle");

        sparkle.style.left = Math.random() * 98 + "%";
        sparkle.style.top = Math.random() * 98 + "%";

        sparkle.style.animationDelay = Math.random() * 3 + "s";
        sparkle.style.animationDuration = (2 + Math.random() * 3) + "s";

        sparkleGarden.appendChild(sparkle);
    }
}
