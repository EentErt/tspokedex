export async function commandCatch(state, ...args) {
    console.log(`Throwing a Pokeball at ${args[0]}...`);
    try {
        const pokemon = await state.pokeapi.fetchPokemon(args[0]);
        const catchChance = Math.random();
        if (catchChance * pokemon.base_experience < 50) {
            state.pokedex[pokemon.name] = pokemon;
            console.log(`${pokemon.name} caught!`);
            return;
        }
        else {
            console.log(`${pokemon.name} escaped!`);
            return;
        }
    }
    catch (error) {
        console.log("Error fetching pokemon:", error);
    }
}
