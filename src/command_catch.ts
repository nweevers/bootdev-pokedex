import type { State } from './types.js';
import { commandExit } from './command_exit.js';

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args[0];

    if (!pokemonName) {
        commandExit(state);
        return;
    }

    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const data = await state.pokeAPI.fetchPokemon(pokemonName);

    if (data.name !== pokemonName) {
        console.log(`${pokemonName} is not the pokemon you are looking for.`);
        // commandExit(state);
        return;
    }

    const isCatched = Math.random() < 0.5;
    if (isCatched) {
        console.log(`${pokemonName} was caught!`);
        state.pokedex.addPokemonToParty(data);
    } else {
        console.log(`${pokemonName} escaped!`);
    }
}
