export async function commandPokedex(state, ...args) {
    console.log("Your pokedex:");
    for (const pokemon in state.pokedex) {
        console.log(" -", pokemon);
    }
}
