import type { Season } from '../context/SeasonContext';

/**
 * Get the season to display on the home page.
 * Controlled by VITE_HOME_SEASON environment variable.
 * 
 * To switch to Season 2026:
 * 1. Change VITE_HOME_SEASON=2026 in .env file
 * 2. Restart the dev server
 */
export const getHomeSeason = (): Season => {
    const season = import.meta.env.VITE_HOME_SEASON;

    if (season === '2026') return '2026';

    // Default to 2025
    return '2025';
};
