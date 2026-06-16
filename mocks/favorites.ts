import { getMockWeather } from './mocks';

const mockFavoriteCityNames = ['Kyiv', 'London', 'Tokyo'] as const;

export function getMockFavoriteWeather() {
  return mockFavoriteCityNames
    .map((city) => getMockWeather(city))
    .filter((weather): weather is NonNullable<typeof weather> => weather !== null);
}
