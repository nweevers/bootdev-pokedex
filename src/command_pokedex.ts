import type { State } from './types.js';

export function commandPokedex(state: State): void {
    const party = state.pokedex.getParty();

    if (party.length === 0) {
        console.log('Your Pokedex is empty.');
        return;
    }

    console.log('Your Pokedex:');
    for (const pokemon of party) {
        console.log(` - ${pokemon.name}`);
    }
}
