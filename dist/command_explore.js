export async function commandExplore(state, ...args) {
    console.log(`Exploring ${args[0]}...`);
    try {
        const location = await state.pokeapi.fetchLocation(args[0]);
        printPokemon(location);
    }
    catch (error) {
        console.log("Error fetching location:", error);
    }
}
function printPokemon(location) {
    for (const enc of location.pokemon_encounters) {
        console.log(` - ${enc.pokemon.name}`);
    }
}
