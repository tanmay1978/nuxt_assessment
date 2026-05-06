import { ref } from 'vue';

interface GameIdResponse {
  ids: number[];
}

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
  // add other fields your UI needs
}

const API_BASE = import.meta.env.VITE_API_BASE_URL;

function shuffleArray<T>(items: T[]): T[] {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export async function fetchGameIdsByDateRange(from: string, to: string): Promise<number[]> {
  const response = await $fetch<GameIdResponse>(
    `/api/v1/games/by-date-range?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    { baseURL: API_BASE }
  );
  return response.ids;
}

export async function fetchGameById(id: number): Promise<GameResponse> {
  const response = await $fetch<GameResponse>(`/api/v1/games/${id}`, { baseURL: API_BASE });
  return response.data;
}

export async function fetchRandomGamesFromDateRange(count = 15): Promise<GameResponse[]> {
  const ids = await fetchGameIdsByDateRange('2015-01-01', '2017-12-31');
  const selectedIds = shuffleArray(ids).slice(0, count);

  const games = await Promise.all(selectedIds.map(id => fetchGameById(id)));
  return games;
}