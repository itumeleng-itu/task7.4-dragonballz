interface Character {
    id: number;
    name: string;
    ki: string;
    maxKi: string;
    race: string;
    gender: string;
    description: string;
    image: string;
    affiliation: string;
}

class DevCardManager {
  private characters: Character[] = [];
  private container: HTMLElement | null;

  constructor() {
    this.container = document.querySelector('.container');
  }

  // Inside the DevCardManager class
   async fetchCharacters(): Promise<void> {
      try {
      const response = await fetch("http://localhost:8080/items");
      if (!response.ok) {
          throw new Error("Failed to fetch data.");
      }
      const data = await response.json();
      // Check if data is an array before assigning it
      if (Array.isArray(data)) {
          this.characters = data;
          console.log("Data fetched:", this.characters);
          this.renderAllCharacters();
      } else {
          throw new Error("Fetched data is not an array.");
      }
      } catch (error) {
      console.error("Error fetching data:", error);
      if (this.container) {
          this.container.innerHTML = "<p>Failed to load characters. Please ensure the JSON server is running and the data is a valid array.</p>";
      }
      }
  }

  private renderCharacter(character: Character): void {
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

    private renderAllCharacters(): void {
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