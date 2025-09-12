import { State } from "./state.js";
import { PokeAPI, ShallowLocations } from "./pokeapi.js";

export async function commandMap(state: State): Promise<void> {
    try {
        const locations = await state.pokeapi.fetchLocations(state.nextLocationsURL ? state.nextLocationsURL : undefined);
        printLocations(locations);
        state.nextLocationsURL = locations.next;
        state.prevLocationsURL = locations.previous;
    } catch (error) {
        console.log("Error fetching locations:", error);
    }
}

export async function commandMapb(state: State): Promise<void> {
    if (state.prevLocationsURL === null) {
        console.log("you're on the first page");
        return;
    }
    try {
        let locations = await state.pokeapi.fetchLocations(state.prevLocationsURL ? state.prevLocationsURL : undefined);
        printLocations(locations);
        state.nextLocationsURL = locations.next;
        state.prevLocationsURL = locations.previous;
    } catch (error) {
        console.log("Error fetching locations:", error);
    }
}

function printLocations(locations: ShallowLocations): void {
    for (const loc of locations.results) {
        console.log(`${loc.name}`);
    }
}