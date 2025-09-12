import { createInterface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMap, commandMapb } from "./command_map.js";
export function initState() {
    const rl = createInterface({ input: process.stdin, output: process.stdout, prompt: "Pokedex > " });
    const commands = getCommands();
    const pokeapi = new PokeAPI();
    return {
        rl: rl,
        commands: commands,
        pokeapi: pokeapi,
        nextLocationsURL: null,
        prevLocationsURL: null,
    };
}
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays a list of locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous list of locations",
            callback: commandMapb,
        },
    };
}
