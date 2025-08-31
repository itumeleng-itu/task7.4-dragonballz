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
declare class CharacterDetailManager {
    private detailsRoot;
    private grid;
    constructor();
    private init;
    private getCharacterIdFromUrl;
    private renderIdInput;
    private showDetailsUI;
    private showGrid;
    fetchCharacterDetails(characterId: string): Promise<void>;
    private renderCharacterDetails;
    private backToInput;
}
//# sourceMappingURL=details.d.ts.map