"use strict";
const values = [
    "assets/harry potter.webp",
    "assets/orange.avif",
    "assets/red apple.webp",
    "assets/green apple.webp",
    "assets/grap.webp",
    "assets/cat side eye.webp",
    "assets/cute cat.webp",
    "assets/snake.avif",
    "assets/boy.png",
    "assets/duck.webp",
];
let cards = [];
let flippedCards = [];
const board = document.getElementById("game-board");
// 🧠 Initialize Game
function initGame() {
    const duplicated = [...values, ...values];
    cards = duplicated
        .map((val, index) => ({
        id: index,
        value: val,
        isFlipped: false,
        isMatched: false,
    }))
        .sort(() => Math.random() - 0.5);
    render();
}
// 🎨 Render Cards
function render() {
    board.innerHTML = "";
    cards.forEach(card => {
        const div = document.createElement("div");
        div.className = "card";
        if (card.isFlipped || card.isMatched) {
            div.classList.add("flipped");
            const img = document.createElement("img");
            img.src = card.value;
            div.appendChild(img);
        }
        div.addEventListener("click", () => handleClick(card.id));
        board.appendChild(div);
    });
}
// 🖱️ Handle Click
function handleClick(id) {
    const card = cards.find(c => c.id === id);
    if (card.isFlipped || card.isMatched || flippedCards.length === 2)
        return;
    card.isFlipped = true;
    flippedCards.push(card);
    if (flippedCards.length === 2) {
        checkMatch();
    }
    render();
}
// ✅ Check Match
function checkMatch() {
    const [c1, c2] = flippedCards;
    if (c1.value === c2.value) {
        c1.isMatched = true;
        c2.isMatched = true;
        flippedCards = [];
    }
    else {
        setTimeout(() => {
            c1.isFlipped = false;
            c2.isFlipped = false;
            flippedCards = [];
            render();
        }, 800);
    }
}
// 🚀 Start Game
initGame();
