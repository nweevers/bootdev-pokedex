import type { Interface } from 'readline';
import type { PokeAPI } from './pokeapi.js';
import { Pokedex } from './pokedex.js';

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => void | Promise<void>;
};

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    pokedex: Pokedex;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
};

export type CacheEntry<T> = {
    createdAt: number; // Date.now()
    val: T;
};

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        name: string;
        url: string;
    }[];
};

export type Location = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: {
        encounter_method: {
            name: string;
            url: string;
        };
        version_details: {
            rate: number;
            version: {
                name: string;
                url: string;
            };
        }[];
    }[];
    location: {
        name: string;
        url: string;
    };
    names: {
        name: string;
        language: {
            name: string;
            url: string;
        };
    }[];
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
        version_details: {
            version: {
                name: string;
                url: string;
            };
            max_chance: number;
            encounter_details: {
                min_level: number;
                max_level: number;
                condition_values: unknown[];
                chance: number;
                method: {
                    name: string;
                    url: string;
                };
            }[];
        }[];
    }[];
};

type NamedAPIResource = {
    name: string;
    url: string;
};

type AbilitySlot = {
    is_hidden: boolean;
    slot: number;
    ability: NamedAPIResource | null;
};

type VersionDetail = {
    rarity: number;
    version: NamedAPIResource;
};

type SpriteSet = {
    back_default?: string | null;
    back_female?: string | null;
    back_shiny?: string | null;
    back_shiny_female?: string | null;
    front_default?: string | null;
    front_female?: string | null;
    front_shiny?: string | null;
    front_shiny_female?: string | null;
    [key: string]: string | null | SpriteSet | undefined;
};

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    is_default: boolean;
    order: number;
    weight: number;
    abilities: AbilitySlot[];
    forms: NamedAPIResource[];
    game_indices: {
        game_index: number;
        version: NamedAPIResource;
    }[];
    held_items: {
        item: NamedAPIResource;
        version_details: VersionDetail[];
    }[];
    location_area_encounters: string;
    moves: {
        move: NamedAPIResource;
        version_group_details: {
            level_learned_at: number;
            version_group: NamedAPIResource;
            move_learn_method: NamedAPIResource;
            order: number | null;
        }[];
    }[];
    species: NamedAPIResource;
    sprites: SpriteSet & {
        other: Record<string, SpriteSet>;
        versions: Record<string, Record<string, SpriteSet>>;
    };
    cries: {
        latest: string;
        legacy: string;
    };
    stats: {
        base_stat: number;
        effort: number;
        stat: NamedAPIResource;
    }[];
    types: {
        slot: number;
        type: NamedAPIResource;
    }[];
    past_types: {
        generation: NamedAPIResource;
        types: {
            slot: number;
            type: NamedAPIResource;
        }[];
    }[];
    past_abilities: {
        generation: NamedAPIResource;
        abilities: AbilitySlot[];
    }[];
};
