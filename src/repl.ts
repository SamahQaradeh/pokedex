import { initState } from "./state.js";
//import { cleanInput } from "./repl.js";
import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 0);
}


export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", async (line) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      state.rl.prompt();
      return;
    }

    try {
      const args = words.slice(1);
      await command.callback(state, ...args);

    } catch (err) {
      console.error("Error:", err);
    }

    state.rl.prompt();
  });
}

