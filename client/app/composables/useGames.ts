import { ref } from 'vue';

// Define the structure of the response for game IDs and game details
interface GameIdResponse {
  ids: number[];
}

// Define the structure of the game details response, including nested genre information
export interface GameResponse {
    id: number;
    title: string;
    release_date: string;
    rating: number,
    genre: {
        id: number;
        name: string;
        createdAt: string;
        updatedAt: string;
    };
    reviews: number;
}

// Base URL for the API, read from environment variables for flexibility across different environments (development, staging, production)
const API_BASE = import.meta.env.VITE_API_BASE_URL;

// Helper function to shuffle an array in-place
function shuffleArray<T>(items: T[]): T[] {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Fetch game IDs within a specified date range by making a GET request to the API endpoint
export async function fetchGameIdsByDateRange(from: string, to: string): Promise<number[]> {
  const response = await $fetch<GameIdResponse>(
    `/api/v1/games/by-date-range?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    { baseURL: API_BASE }
  );
  return response.ids;
}

// Fetch a specific game by its ID by making a GET request to the API endpoint and returning the game details
export async function fetchGameById(id: number): Promise<GameResponse> {
  const response = await $fetch<GameResponse>(`/api/v1/games/${id}`, { baseURL: API_BASE });
  return response.data;
}

// Fetch a specified number of random games from a defined date range by first fetching all game IDs, shuffling them, and then fetching details for the selected IDs
export async function fetchRandomGamesFromDateRange(count = 15): Promise<GameResponse[]> {
  const ids = await fetchGameIdsByDateRange('2015-01-01', '2017-12-31');
  const selectedIds = shuffleArray(ids).slice(0, count);

  const games = await Promise.all(selectedIds.map(id => fetchGameById(id)));
  return games;
}