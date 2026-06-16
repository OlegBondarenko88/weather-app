import type { WeatherData } from '../types/weatherTypes';

export const DEFAULT_CITY = 'Kyiv';

const mockWeatherByCity: Record<string, WeatherData> = {
  kyiv: {
    city: 'Kyiv',
    country: 'Ukraine',
    current: {
      temp: 18,
      feelsLike: 17,
      condition: 'Partly cloudy',
      humidity: 62,
      windSpeed: 14,
      uvIndex: 6,
      sunrise: '05:12',
      sunset: '21:04',
    },
    forecast: [
      {
        date: '2026-06-16',
        dayLabel: 'Today',
        high: 21,
        low: 14,
        condition: 'Partly cloudy',
      },
      {
        date: '2026-06-17',
        dayLabel: 'Wed',
        high: 23,
        low: 15,
        condition: 'Sunny',
      },
      {
        date: '2026-06-18',
        dayLabel: 'Thu',
        high: 20,
        low: 13,
        condition: 'Light rain',
      },
    ],
  },
  london: {
    city: 'London',
    country: 'United Kingdom',
    current: {
      temp: 15,
      feelsLike: 13,
      condition: 'Overcast',
      humidity: 78,
      windSpeed: 18,
      uvIndex: 3,
      sunrise: '04:43',
      sunset: '21:22',
    },
    forecast: [
      {
        date: '2026-06-16',
        dayLabel: 'Today',
        high: 17,
        low: 12,
        condition: 'Overcast',
      },
      {
        date: '2026-06-17',
        dayLabel: 'Wed',
        high: 18,
        low: 11,
        condition: 'Light rain',
      },
      {
        date: '2026-06-18',
        dayLabel: 'Thu',
        high: 19,
        low: 13,
        condition: 'Partly cloudy',
      },
    ],
  },
  'new york': {
    city: 'New York',
    country: 'United States',
    current: {
      temp: 24,
      feelsLike: 26,
      condition: 'Sunny',
      humidity: 55,
      windSpeed: 10,
      uvIndex: 8,
      sunrise: '05:25',
      sunset: '20:31',
    },
    forecast: [
      {
        date: '2026-06-16',
        dayLabel: 'Today',
        high: 27,
        low: 19,
        condition: 'Sunny',
      },
      {
        date: '2026-06-17',
        dayLabel: 'Wed',
        high: 29,
        low: 21,
        condition: 'Mostly sunny',
      },
      {
        date: '2026-06-18',
        dayLabel: 'Thu',
        high: 25,
        low: 20,
        condition: 'Thunderstorms',
      },
    ],
  },
  tokyo: {
    city: 'Tokyo',
    country: 'Japan',
    current: {
      temp: 22,
      feelsLike: 24,
      condition: 'Humid',
      humidity: 82,
      windSpeed: 8,
      uvIndex: 5,
      sunrise: '04:26',
      sunset: '19:02',
    },
    forecast: [
      {
        date: '2026-06-16',
        dayLabel: 'Today',
        high: 25,
        low: 20,
        condition: 'Humid',
      },
      {
        date: '2026-06-17',
        dayLabel: 'Wed',
        high: 26,
        low: 21,
        condition: 'Light rain',
      },
      {
        date: '2026-06-18',
        dayLabel: 'Thu',
        high: 24,
        low: 19,
        condition: 'Cloudy',
      },
    ],
  },
  paris: {
    city: 'Paris',
    country: 'France',
    current: {
      temp: 20,
      feelsLike: 19,
      condition: 'Clear',
      humidity: 58,
      windSpeed: 12,
      uvIndex: 7,
      sunrise: '05:48',
      sunset: '21:38',
    },
    forecast: [
      {
        date: '2026-06-16',
        dayLabel: 'Today',
        high: 22,
        low: 15,
        condition: 'Clear',
      },
      {
        date: '2026-06-17',
        dayLabel: 'Wed',
        high: 24,
        low: 16,
        condition: 'Sunny',
      },
      {
        date: '2026-06-18',
        dayLabel: 'Thu',
        high: 21,
        low: 14,
        condition: 'Partly cloudy',
      },
    ],
  },
};

function normalizeCity(city: string) {
  return city.trim().toLowerCase();
}

export function getMockWeather(city: string): WeatherData | null {
  return mockWeatherByCity[normalizeCity(city)] ?? null;
}

export function getDefaultMockWeather(): WeatherData {
  return mockWeatherByCity[normalizeCity(DEFAULT_CITY)];
}

export function getAvailableCities(): string[] {
  return Object.values(mockWeatherByCity).map((data) => data.city);
}
