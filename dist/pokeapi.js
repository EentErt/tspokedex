export class PokeAPI {
    static baseUrl = "https://pokeapi.co/api/v2/location-area";
    constructor() { }
    async fetchLocations(pageURL) {
        const init = { method: "GET", mode: "cors" };
        const path = pageURL ? pageURL : PokeAPI.baseUrl;
        const response = await fetch(path, init);
        return response.json();
    }
    async fetchLocation(locationName) {
        const init = { method: "GET", mode: "cors" };
        const path = "/location-area/" + locationName;
        ;
        const response = await fetch(PokeAPI.baseUrl + path, init);
        return response.json();
    }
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
