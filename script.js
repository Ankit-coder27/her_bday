// 🌸 FLOATING FLOWERS AND HEARTS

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

    setTimeout(() => petal.remove(), 17000);
}

setInterval(createPetal, 500);


// 💗 HEART AND SPARKLE MOUSE TRAIL

function createSparkle(x, y) {
    const sparkle = document.createElement("div");

    const symbols = ["✨", "💗", "♡", "💕"];

    sparkle.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    sparkle.style.position = "fixed";
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize = "23px";
    sparkle.style.zIndex = "99999";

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

    setTimeout(() => sparkle.remove(), 1000);
}

let lastSparkle = 0;

document.addEventListener("pointermove", (event) => {
    const now = Date.now();

    if (now - lastSparkle > 65) {
        createSparkle(event.clientX, event.clientY);
        lastSparkle = now;
    }
});


// 🎂 ENTER THE LITTLE UNIVERSE

const enterButton = document.getElementById("enterButton");

const welcomeScreen = document.querySelector(".welcome-screen");

const birthdayScreen = document.getElementById("birthdayScreen");

if (enterButton && welcomeScreen && birthdayScreen) {

    enterButton.addEventListener("click", function () {

        welcomeScreen.style.transition = "opacity 1.5s ease";
        welcomeScreen.style.opacity = "0";

        setTimeout(() => {

            welcomeScreen.style.display = "none";

            birthdayScreen.style.display = "flex";

        }, 1500);

    });

} else {
    console.error("Birthday screen elements could not be found!");
}
