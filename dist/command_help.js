export async function commandHelp(state) {
    console.log("Usage:\n");
    for (const cmd in state.commands) {
        console.log(`${state.commands[cmd].name}: ${state.commands[cmd].description}`);
    }
}
