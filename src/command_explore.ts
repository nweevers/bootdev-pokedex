import type { State } from './types.js';
import { commandExit } from './command_exit.js';

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    const locationName = args[0];

    if (!locationName) {
        commandExit(state);
        return;
    }

    console.log(`Exploring ${locationName}...`);

    const data = await state.pokeAPI.fetchLocation(locationName);
    console.log('Found Pokemon:');
    for (const pokemon of data.pokemon_encounters) {
        console.log(`- ${pokemon.pokemon.name}`);
    }
}
