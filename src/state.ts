import { createInterface } from 'readline';
import { stdin, stdout } from 'process';
import { commandCatch } from './command_catch.js';
import { commandHelp } from './command_help.js';
import { commandExit } from './command_exit.js';
import { commandExplore } from './command_explore.js';
import { commandMap } from './command_map.js';
import { commandMapb } from './command_mapb.js';
import { commandInspect } from './command_inspect.js';
import { commandPokedex } from './command_pokedex.js';
import { PokeAPI } from './pokeapi.js';
import { Pokedex } from './pokedex.js';
import type { CLICommand, State } from './types.js';

export function initState(): State {
    const rl = createInterface({
        input: stdin,
        output: stdout,
        prompt: 'Pokedex > ',
    });

    const commands: Record<string, CLICommand> = {
        catch: {
            name: 'catch',
            description: 'Catch a pokemon',
            callback: commandCatch,
        },
        help: {
            name: 'help',
            description: 'Displays a help message',
            callback: commandHelp,
        },
        exit: {
            name: 'exit',
            description: 'Exit the Pokedex',
            callback: commandExit,
        },
        explore: {
            name: 'explore',
            description: 'Explore a location area',
            callback: commandExplore,
        },
        inspect: {
            name: 'inspect',
            description: 'Inspect a caught pokemon',
            callback: commandInspect,
        },
        map: {
            name: 'map',
            description: 'Displays the next 20 location areas',
            callback: commandMap,
        },
        mapb: {
            name: 'mapb',
            description: 'Displays the previous 20 location areas',
            callback: commandMapb,
        },
        pokedex: {
            name: 'pokedex',
            description: 'Lists all caught pokemon',
            callback: commandPokedex,
        },
    };

    return {
        rl,
        commands,
        pokeAPI: new PokeAPI(),
        pokedex: new Pokedex(),
        nextLocationsURL: null,
        prevLocationsURL: null,
    };
}
