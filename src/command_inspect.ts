import { State } from "./state.js";
import { Pokemon } from "./pokeapi.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    const pokemonName = args[0];

    if (pokemonName in state.pokedex) {
        printPokemon(state.pokedex[pokemonName]);
        return; 
    }

    

    console.log(`${pokemonName} is not in your pokedex.`);
    return;
}

function printPokemon(pokemon: Pokemon) {
    console.log(`Name:`, pokemon.name);
    console.log("Height:", pokemon.height);
    console.log("Weight:", pokemon.weight);
    console.log("Stats:");
    console.log("   -hp:", pokemon.stats.find(s => s.stat.name === "hp")?.base_stat);
    console.log("   -attack:", pokemon.stats.find(s => s.stat.name === "attack")?.base_stat);
    console.log("   -defense:", pokemon.stats.find(s => s.stat.name === "defense")?.base_stat);
    console.log("   -special-attack:", pokemon.stats.find(s => s.stat.name === "special-attack")?.base_stat);
    console.log("   -special-defense:", pokemon.stats.find(s => s.stat.name === "special-defense")?.base_stat);
    console.log("   -speed:", pokemon.stats.find(s => s.stat.name === "speed")?.base_stat);
    console.log("Types:");
    for (const type of pokemon.types) {
        console.log("  -", type.type.name);
    }
}