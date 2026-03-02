// import type { CLICommand } from "./command.js";

// export function commandHelp(commands: Record<string, CLICommand>) {
//   console.log("Welcome to the Pokedex!");
//   console.log("Usage:\n");

//   for (const key in commands) {
//     const cmd = commands[key];
//     console.log(`${cmd.name}: ${cmd.description}`);
//   }
// }

import type { State } from "./state.js";

export async function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");

  for (const key in state.commands) {
    const cmd = state.commands[key];
    console.log(`${cmd.name}: ${cmd.description}`);
  }
}
