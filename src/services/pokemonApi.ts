import axios from 'axios';
import { Pokemon, PokemonListResponse, PokemonSpecies } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

const pokemonApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const pokemonService = {
  getPokemonList: async (limit: number = 20, offset: number = 0): Promise<PokemonListResponse> => {
    try {
      const response = await pokemonApi.get(`/pokemon?limit=${limit}&offset=${offset}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching Pokemon list:', error);
      throw error;
    }
  },

  getPokemon: async (idOrName: string | number): Promise<Pokemon> => {
    try {
      const response = await pokemonApi.get(`/pokemon/${idOrName}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching Pokemon ${idOrName}:`, error);
      throw error;
    }
  },

  getPokemonSpecies: async (idOrName: string | number): Promise<PokemonSpecies> => {
    try {
      const response = await pokemonApi.get(`/pokemon-species/${idOrName}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching Pokemon species ${idOrName}:`, error);
      throw error;
    }
  },

  getMultiplePokemon: async (ids: (string | number)[]): Promise<Pokemon[]> => {
    try {
      const promises = ids.map(id => pokemonService.getPokemon(id));
      return await Promise.all(promises);
    } catch (error) {
      console.error('Error fetching multiple Pokemon:', error);
      throw error;
    }
  },

  searchPokemon: async (query: string, limit: number = 100): Promise<Pokemon[]> => {
    try {
      const listResponse = await pokemonService.getPokemonList(limit, 0);
      
      const filteredResults = listResponse.results.filter(pokemon => 
        pokemon.name.toLowerCase().includes(query.toLowerCase())
      );
      
      const pokemonPromises = filteredResults.map(pokemon => 
        pokemonService.getPokemon(pokemon.name)
      );
      
      return await Promise.all(pokemonPromises);
    } catch (error) {
      console.error('Error searching Pokemon:', error);
      throw error;
    }
  },

  getPokemonTypes: async () => {
    try {
      const response = await pokemonApi.get('/type');
      return response.data;
    } catch (error) {
      console.error('Error fetching Pokemon types:', error);
      throw error;
    }
  }
};

export default pokemonService;
