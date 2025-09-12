export class PokeAPI {
    private static readonly baseUrl = "https://pokeapi.co/api/v2/location-area";

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const init: RequestInit = { method: "GET", mode: "cors" };
        const path = pageURL ? pageURL : PokeAPI.baseUrl;

        const response = await fetch(path, init);
        return response.json();
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const init: RequestInit = { method: "GET", mode: "cors" };
        const path = "/location-area/" + locationName;;

        const response = await fetch(PokeAPI.baseUrl + path, init);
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

/*
export type Location = {
  game_index: number
  id: number
  location: Location
  name: string
  names: Name[]
  pokemon_encounters: PokemonEncounter[]
}
  */