import { State } from "./state.js";


export function startREPL(state: State) {

    state.rl.prompt();
    state.rl.on("line", async (input: string) => {
        let args = cleanInput(input);
        if (args.length === 0) {
            state.rl.prompt();
            return;
        }
        try {
            await parseInput(state, args);
        } catch (error) {
            console.log("Error:", error);
        }
        state.rl.prompt();
        return;
    })
}

async function parseInput(state: State, args: string[]) {
    if (state.commands[args[0]] === undefined) {
        console.log("unknown command");
    } else {
        await state.commands[args[0]].callback(state, args[1]);
    }
}

export function cleanInput(input: string): string[] {
    let output = input.split(" ");
    output = output.map((s) => s.trim());
    output = output.map((s) => s.toLowerCase());
    output = output.filter((s) => s.length > 0);
    return output;
}