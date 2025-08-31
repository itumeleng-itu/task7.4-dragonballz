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
declare class DevCardManager {
    private characters;
    private container;
    constructor();
    fetchCharacters(): Promise<void>;
    private renderCharacter;
    private renderAllCharacters;
}
//# sourceMappingURL=main.d.ts.map