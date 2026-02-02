import type { Season } from '../context/SeasonContext';

export const getApiBySeason = (season: Season): string => {
  const api =
    season === '2026'
      ? import.meta.env.VITE_API_BASE_URL_2026
      : import.meta.env.VITE_API_BASE_URL_2025;

  if (!api) {
    console.warn(`API base URL is not defined for season ${season}`);
  }

  return api;
};
