export const DEFAULT_LOCALE = 'en_US';

export const SEARCH_DEBOUNCE_MS = 500;

export const ROUTES = {
  HOME: '/',
  DETAILS: '/details',
  FAVORITES: '/favorites',
};

export const CACHE_TAGS = {
  WEATHER: 'weather',
};

export const STORAGE_KEYS = {
  SELECTED_CITY: 'weather-app:selected-city',
} as const;
