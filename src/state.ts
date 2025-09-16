import { createInterface, type Interface } from "readline"
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { Pokemon } from "./pokeapi.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
}

export function initState(): State {
    const rl = createInterface({input: process.stdin, output: process.stdout, prompt: "Pokedex > "});
    const commands = getCommands();
    const pokeapi = new PokeAPI();

    return {
        rl: rl,
        commands: commands,
        pokeapi: pokeapi,
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokedex: {},
    };
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export function getCommands(): Record<string, CLICommand> {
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
        explore: {
            name: "explore",
            description: "Explore a location",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catch a pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect a pokemon in your pokedex",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "List all caught pokemon",
            callback: commandPokedex,
        },
    };
}