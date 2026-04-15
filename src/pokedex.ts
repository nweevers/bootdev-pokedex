import type { Pokemon } from './types.js';

export class Pokedex {
    #party: Pokemon[] = [];

    public addPokemonToParty(pokemon: Pokemon) {
        this.#party.push(pokemon);
    }

    public getParty() {
        return this.#party;
    }

    public getPokemonByName(name: string): Pokemon | undefined {
        return this.#party.find((p) => p.name === name);
    }
}
