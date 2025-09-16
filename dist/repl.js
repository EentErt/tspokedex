export function startREPL(state) {
    state.rl.prompt();
    state.rl.on("line", async (input) => {
        let args = cleanInput(input);
        if (args.length === 0) {
            state.rl.prompt();
            return;
        }
        try {
            await parseInput(state, args);
        }
        catch (error) {
            console.log("Error:", error);
        }
        state.rl.prompt();
        return;
    });
}
async function parseInput(state, args) {
    if (state.commands[args[0]] === undefined) {
        console.log("unknown command");
    }
    else {
        await state.commands[args[0]].callback(state, args[1]);
    }
}
export function cleanInput(input) {
    let output = input.split(" ");
    output = output.map((s) => s.trim());
    output = output.map((s) => s.toLowerCase());
    output = output.filter((s) => s.length > 0);
    return output;
}
