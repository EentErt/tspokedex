import { State } from "./state.js";

export async function commandHelp(state: State): Promise<void> {
    console.log("Usage:\n");
    for (const cmd in state.commands) {
        console.log(`${state.commands[cmd].name}: ${state.commands[cmd].description}`);
    }
}