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
class CharacterDetailManager {
    constructor() {
        this.detailsRoot = document.getElementById('details-root');
        this.grid = document.querySelector('.container');
        this.init();
    }
    init() {
        const characterId = this.getCharacterIdFromUrl();
        if (characterId) {
            this.showDetailsUI();
            this.fetchCharacterDetails(characterId);
        }
        else {
            this.renderIdInput();
        }
    }
    getCharacterIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    }
    renderIdInput() {
        if (this.detailsRoot) {
            this.detailsRoot.innerHTML = `
        <div class="detail-card">
          <div class="detail-header">
            <h2>Enter Character ID</h2>
          </div>
          <div class="detail-body">
            <input type="number" id="character-id-input" placeholder="Character ID" style="padding:0.5rem;font-size:1rem;width:60%;margin-bottom:1rem;" />
            <button id="fetch-character-btn" style="padding:0.5rem 1rem;font-size:1rem;">Fetch Character</button>
            <div id="error-message" style="color:#c00;margin-top:1rem;"></div>
          </div>
        </div>
      `;
            this.detailsRoot.style.display = 'block';
            if (this.grid)
                this.grid.style.display = 'block';
            const btn = document.getElementById('fetch-character-btn');
            btn === null || btn === void 0 ? void 0 : btn.addEventListener('click', () => {
                const input = document.getElementById('character-id-input');
                const id = input.value.trim();
                if (id) {
                    this.showDetailsUI();
                    this.fetchCharacterDetails(id);
                }
                else {
                    const err = document.getElementById('error-message');
                    if (err)
                        err.textContent = 'Please enter a valid ID.';
                }
            });
        }
    }
    showDetailsUI() {
        if (this.grid)
            this.grid.style.display = 'none';
        if (this.detailsRoot)
            this.detailsRoot.style.display = 'block';
    }
    showGrid() {
        if (this.grid)
            this.grid.style.display = 'grid';
        if (this.detailsRoot)
            this.detailsRoot.style.display = 'block';
    }
    fetchCharacterDetails(characterId) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!characterId)
                return;
            try {
                const response = yield fetch(`http://localhost:8080/items/${characterId}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch character details.");
                }
                const character = yield response.json();
                this.renderCharacterDetails(character);
            }
            catch (error) {
                console.error("Error fetching character details:", error);
                if (this.detailsRoot) {
                    this.detailsRoot.innerHTML = `<div class="detail-card"><div class="detail-header"><h2>Error</h2></div><div class="detail-body"><p>Failed to load character details. Please check the ID and server.</p><button id="back-btn">Back</button></div></div>`;
                    const backBtn = document.getElementById('back-btn');
                    backBtn === null || backBtn === void 0 ? void 0 : backBtn.addEventListener('click', () => this.backToInput());
                }
            }
        });
    }
    renderCharacterDetails(character) {
        if (this.detailsRoot) {
            this.detailsRoot.innerHTML = `
        <div class="detail-card">
          <div class="detail-header">
            <h2>${character.name}</h2>
            <img src="${character.image}" alt="${character.name}"/>
          </div>
          <div class="detail-body">
            <p><strong>Race:</strong> ${character.race}</p>
            <p><strong>Gender:</strong> ${character.gender}</p>
            <p><strong>Ki:</strong> ${character.ki} / ${character.maxKi}</p>
            <p><strong>Affiliation:</strong> ${character.affiliation}</p>
            <p class="description">${character.description}</p>
            <button id="back-btn">Back</button>
          </div>
        </div>
      `;
            const backBtn = document.getElementById('back-btn');
            backBtn === null || backBtn === void 0 ? void 0 : backBtn.addEventListener('click', () => this.backToInput());
        }
    }
    backToInput() {
        if (this.grid)
            this.grid.style.display = 'grid';
        if (this.detailsRoot)
            this.detailsRoot.innerHTML = '';
        this.renderIdInput();
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new CharacterDetailManager();
});
//# sourceMappingURL=details.js.map