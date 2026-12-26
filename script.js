// SCROLL TO SECTION
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}


// FLIP COMPLIMENT CARDS
function flipCard(card) {
    card.classList.toggle("flipped");
}


// OPEN GIFT
function openGift() {
    const giftBox = document.getElementById("giftBox");
    const giftMessage = document.getElementById("giftMessage");
    const giftButton = document.getElementById("giftButton");

    giftBox.textContent = "🎉";
    giftMessage.classList.add("show");
    giftButton.querySelector(".gift-instruction").textContent = "SURPRISE!";

    createConfetti();
}


// OPEN LETTER
function openLetter() {
    const envelope = document.getElementById("envelope");
    const letterMessage = document.getElementById("letterMessage");
    const hint = document.getElementById("envelopeHint");

    envelope.classList.add("open");
    hint.textContent = "YOUR LITTLE LETTER IS OPEN ♡";

    setTimeout(() => {
        letterMessage.classList.add("show");

        letterMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 500);
}


// CONFETTI CELEBRATION
function celebrate() {
    createConfetti();

    const button = document.querySelector(".final-content .main-button");
    button.textContent = "HAPPY BIRTHDAY, SHIZA! ♡";

    setTimeout(() => {
        button.textContent = "ONE MORE CELEBRATION! 🎉";
    }, 2500);
}


// CREATE CONFETTI
function createConfetti() {
    const container = document.getElementById("confettiContainer");

    const confettiSymbols = [
        "✦", "♡", "✿", "🎉", "✨", "🌸", "⭐"
    ];

    const confettiColors = [
        "#e68da7",
        "#9dbbd8",
        "#e7bd59",
        "#9ab99b",
        "#b8a1d9",
        "#ed9b83"
    ];

    for (let i = 0; i < 75; i++) {
        const piece = document.createElement("span");

        piece.classList.add("confetti-piece");

        piece.textContent =
            confettiSymbols[
                Math.floor(Math.random() * confettiSymbols.length)
            ];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.color =
            confettiColors[
                Math.floor(Math.random() * confettiColors.length)
            ];

        piece.style.fontSize = (12 + Math.random() * 15) + "px";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        piece.style.animationDelay =
            (Math.random() * 0.8) + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}