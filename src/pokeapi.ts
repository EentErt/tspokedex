import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseUrl = "https://pokeapi.co/api/v2/location-area";
    cache = new Cache(1000 * 60);

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        if (this.cache.get<ShallowLocations>(pageURL ?? PokeAPI.baseUrl)) {
            return this.cache.get<ShallowLocations>(pageURL ?? PokeAPI.baseUrl) as ShallowLocations;
        }

        const init: RequestInit = { method: "GET", mode: "cors" };
        const path = pageURL ? pageURL : PokeAPI.baseUrl;

        const response = await fetch(path, init);

        this.cache.add<ShallowLocations>(path, await response.clone().json());

        return response.json();
    }

    async fetchLocation(locationName: string): Promise<Location> {
        if (this.cache.get<Location>(locationName) !== undefined) {
            return this.cache.get<Location>(locationName) as Location;
        }

        const init: RequestInit = { method: "GET", mode: "cors" };

        const response = await fetch(PokeAPI.baseUrl + "/" + locationName, init);

        this.cache.add<Location>(locationName, await response.clone().json());

        return response.json();
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        if (this.cache.get<Pokemon>(pokemonName) !== undefined) {
            return this.cache.get<Pokemon>(pokemonName) as Pokemon;
        }

        const init:RequestInit = {method: "GET", mode: "cors"};

        const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonName, init);

        this.cache.add<Pokemon>(pokemonName, await response.clone().json());

        return response.json();
    }
}

export type ShallowLocations = {
    next: string | null;
    previous: string | null;
    results: Array<{ 
        name: string;
        url: string;
    }>;
}

export type Location = {
    location: Location
    name: string
    pokemon_encounters: Array<{ 
        pokemon: { 
            name: string 
        }
    }>;
}

export type Pokemon = {
    base_experience: number
    name: string
    height: number,
    weight: number,
    stats: Stat[],
    types: Type[],
}

type Stat = {
    base_stat: number,
    stat: { name: string },
}

type Type = {
    type: { name: string },
}