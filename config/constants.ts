export const DEFAULT_LOCALE = 'en_US';

export const SEARCH_DEBOUNCE_MS = 500;

export const FETCH_TIMEOUT_MS = 10_000;

export const ROUTES = {
  HOME: '/',
  DETAILS: '/details',
  FAVORITES: '/favorites',
};

export const CACHE_TAGS = {
  WEATHER: 'weather',
};

export const WEATHER_REFRESH_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

export const STORAGE_KEYS = {
  SELECTED_CITY: 'weather-app:selected-city',
} as const;
