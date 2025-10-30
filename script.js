import { characters } from "./characters.js";

const title = document.querySelector("h1");
const randomButton = document.querySelector(".random-button");
const cardContainer = document.getElementById("card-container");

document.addEventListener("DOMContentLoaded", () => {
    title.textContent = "Dragon Ball Character Cards";

    randomButton.textContent = "Choose A Random Card";

    characters.map((character) => createCard(character));
    randomButton.addEventListener("click", chooseRandomCard);
});

const createCard = (character) => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <div class="images">
            <img class="background" src="${character.background}" />
            <img class="character" src="${character.fighter}" />
        </div>
        <div class="info">
            <h2>${character.name}</h2>
            <span class="super-move">Super Move: ${character.superMove}</span>
            <div class="stats">
                <span>Strength: ${character.strength}</span>
                <span>Speed: ${character.speed}</span>
                <span>Energy: ${character.energy}</span>
                <span>Defense: ${character.defense}</span>
            </div>
        </div>
    `;

    cardContainer.appendChild(div);
};

const chooseRandomCard = () => {
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        card.classList.remove("chosen");
    });
    const randomIndex = Math.floor(Math.random() * cards.length);
    const chosenCard = cards[randomIndex];
    chosenCard.classList.add("chosen");
};
