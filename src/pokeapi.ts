import { Cache } from './pokecache.js';
import type { Location, Pokemon, ShallowLocations } from './types.js';

export class PokeAPI {
    private static readonly baseURL = 'https://pokeapi.co/api/v2';
    private static readonly cacheIntervalMs = 60_000;
    private readonly cache: Cache;

    constructor() {
        this.cache = new Cache(PokeAPI.cacheIntervalMs);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;
        const cachedData = this.cache.get<ShallowLocations>(url);
        if (cachedData) {
            return cachedData;
        }

        const response = await fetch(url);
        const data = await response.json();
        this.cache.add(url, data);
        return data;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cachedData = this.cache.get<Location>(url);
        if (cachedData) {
            return cachedData;
        }

        const response = await fetch(url);
        const data = await response.json();
        this.cache.add(url, data);
        return data;
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cachedData = this.cache.get<Pokemon>(url);
        if (cachedData) {
            return cachedData;
        }

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
        }

        const data = await response.json();
        this.cache.add(url, data);
        return data;
    }
}
