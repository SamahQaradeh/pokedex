import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
};


export class PokeAPI {
  private cache: Cache;

  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {

      this.cache = new Cache(30_000);
  }

 async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
  const url =
    pageURL ?? `${PokeAPI.baseURL}/location-area`;

  const cached = this.cache.get<ShallowLocations>(url);
  if (cached) {
    return cached;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch locations");
  }

  const data = await response.json();

  this.cache.add(url, data);

  return data;
}

async fetchLocation(locationName: string): Promise<any> {
  const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

  const cached = this.cache.get<any>(url);
  if (cached) {
    return cached;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch location");
  }

  const data = await response.json();

  this.cache.add(url, data);

  return data;
}

async fetchPokemon(name: string): Promise<any> {
  const url = `${PokeAPI.baseURL}/pokemon/${name}`;

  const cached = this.cache.get<any>(url);
  if (cached) {
    return cached;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch pokemon");
  }

  const data = await response.json();

  this.cache.add(url, data);

  return data;
}



}
