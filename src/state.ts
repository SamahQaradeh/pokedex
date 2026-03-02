import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>

};


export type State = {
  rl: Interface;
  pokeapi: PokeAPI;
  commands: Record<string, CLICommand>;
  pokedex: Record<string, any>;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};


export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const commands: Record<string, CLICommand> = {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },

    map: {
     name: "map",
     description: "Display next 20 locations",
     callback: async (state: State) => {
    const data = await state.pokeapi.fetchLocations(
      state.nextLocationsURL ?? undefined
    );

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

    for (const loc of data.results) {
      console.log(loc.name);
    }
  },
},

mapb: {
  name: "mapb",
  description: "Display previous 20 locations",
  callback: async (state: State) => {
    if (!state.prevLocationsURL) {
      console.log("you're on the first page");
      return;
    }

    const data = await state.pokeapi.fetchLocations(
      state.prevLocationsURL
    );

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

    for (const loc of data.results) {
      console.log(loc.name);
    }
  },

  
},

explore: {
  name: "explore",
  description: "Explore a location area",
  callback: async (state: State, ...args: string[]) => {
    if (args.length === 0) {
      console.log("You must provide a location area name.");
      return;
    }

    const areaName = args[0];

    console.log(`Exploring ${areaName}...`);

    const data = await state.pokeapi.fetchLocation(areaName);

    console.log("Found Pokemon:");

    for (const encounter of data.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  },
},

catch: {
  name: "catch",
  description: "Catch a Pokemon",
  callback: async (state: State, ...args: string[]) => {
    if (args.length === 0) {
      console.log("You must provide a Pokemon name.");
      return;
    }

    const name = args[0];

    // REQUIRED: Print this BEFORE catching logic
    console.log(`Throwing a Pokeball at ${name}...`);

    const pokemon = await state.pokeapi.fetchPokemon(name);

    const baseExp = pokemon.base_experience;

    // Higher base experience = harder to catch
    const catchChance = Math.max(0.1, 1 - baseExp / 500);

    if (Math.random() < catchChance) {
      console.log(`${name} was caught!`);
      state.pokedex[name] = pokemon;
    } else {
      console.log(`${name} escaped!`);
    }
  },
},


inspect: {
  name: "inspect",
  description: "Inspect a caught Pokemon",
  callback: async (state: State, ...args: string[]) => {
    if (args.length === 0) {
      console.log("You must provide a Pokemon name.");
      return;
    }

    const name = args[0];

    const pokemon = state.pokedex[name];

    if (!pokemon) {
      console.log("you have not caught that pokemon");
      return;
    }

    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    console.log("Stats:");
    for (const stat of pokemon.stats) {
      console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    }

    console.log("Types:");
    for (const type of pokemon.types) {
      console.log(`  - ${type.type.name}`);
    }
  },
},

pokedex: {
  name: "pokedex",
  description: "List all caught Pokemon",
  callback: async (state: State) => {
    console.log("Your Pokedex:");

    const names = Object.keys(state.pokedex);

    for (const name of names) {
      console.log(` - ${name}`);
    }
  },
},





  };

  const pokeapi = new PokeAPI();

return {
  rl,
  pokeapi,
  commands,
  pokedex: {},
  nextLocationsURL: null,
  prevLocationsURL: null,
};


}


