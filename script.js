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


// Desktop mouse effect

let lastSparkle = 0;

document.addEventListener("mousemove", (event) => {

    const now = Date.now();

    if (now - lastSparkle > 70) {

        createSparkle(event.clientX, event.clientY);

        lastSparkle = now;
    }

});


// 📱 Mobile touch effect

document.addEventListener("touchstart", (event) => {

    const touch = event.touches[0];

    createSparkle(touch.clientX, touch.clientY);

});
