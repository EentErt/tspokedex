import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseUrl = "https://pokeapi.co/api/v2/location-area";
    cache = new Cache(1000 * 60);
    constructor() { }
    async fetchLocations(pageURL) {
        if (this.cache.get(pageURL ?? PokeAPI.baseUrl)) {
            return this.cache.get(pageURL ?? PokeAPI.baseUrl);
        }
        const init = { method: "GET", mode: "cors" };
        const path = pageURL ? pageURL : PokeAPI.baseUrl;
        const response = await fetch(path, init);
        this.cache.add(path, await response.clone().json());
        return response.json();
    }
    async fetchLocation(locationName) {
        if (this.cache.get(locationName) !== undefined) {
            return this.cache.get(locationName);
        }
        const init = { method: "GET", mode: "cors" };
        const response = await fetch(PokeAPI.baseUrl + "/" + locationName, init);
        this.cache.add(locationName, await response.clone().json());
        return response.json();
    }
    async fetchPokemon(pokemonName) {
        if (this.cache.get(pokemonName) !== undefined) {
            return this.cache.get(pokemonName);
        }
        const init = { method: "GET", mode: "cors" };
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonName, init);
        this.cache.add(pokemonName, await response.clone().json());
        return response.json();
    }
}
