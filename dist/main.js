"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
class DevCardManager {
    constructor() {
        this.characters = [];
        this.container = document.querySelector('.container');
    }
    // Inside the DevCardManager class
    fetchCharacters() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch("http://localhost:8080/items");
                if (!response.ok) {
                    throw new Error("Failed to fetch data.");
                }
                const data = yield response.json();
                // Check if data is an array before assigning it
                if (Array.isArray(data)) {
                    this.characters = data;
                    console.log("Data fetched:", this.characters);
                    this.renderAllCharacters();
                }
                else {
                    throw new Error("Fetched data is not an array.");
                }
            }
            catch (error) {
                console.error("Error fetching data:", error);
                if (this.container) {
                    this.container.innerHTML = "<p>Failed to load characters. Please ensure the JSON server is running and the data is a valid array.</p>";
                }
            }
        });
    }
    renderCharacter(character) {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.innerHTML = `
      <div class="card-header">
      <img src="${character.image}" alt="${character.name}"/>
      <h3>${character.name}</h3>
      </div>
      <div class="card-body">
      <p><strong>Race:</strong> ${character.race}</p>
      <p><strong>Affiliation:</strong> ${character.affiliation}</p>
      <p><strong>Ki(base):</strong> ${character.ki}</p>
      <p><strong>MaxKi:</strong> ${character.maxKi}</p>
      <p class="description">${character.description}</p>
       </div>
      `;
        if (this.container) {
            this.container.appendChild(card);
        }
    }
    renderAllCharacters() {
        if (this.container) {
            this.container.innerHTML = "";
            this.characters.forEach(character => this.renderCharacter(character));
        }
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const manager = new DevCardManager();
    manager.fetchCharacters();
});
//# sourceMappingURL=main.js.map