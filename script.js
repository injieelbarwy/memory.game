"use strict";
const values = ["A", "B", "C", "D"];
let cards = [];
// duplicate + shuffle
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
const board = document.getElementById("game-board");
let flippedCards = [];
function render() {
    board.innerHTML = "";
    cards.forEach(card => {
        const div = document.createElement("div");
        div.className = "card";
        if (card.isFlipped || card.isMatched) {
            div.classList.add("flipped");
            div.textContent = card.value;
        }
        div.addEventListener("click", () => handleClick(card.id));
        board.appendChild(div);
    });
}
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
initGame();
