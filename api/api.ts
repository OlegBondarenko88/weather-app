import { unstable_cache } from 'next/cache';
import {
  CityResultResponse,
  ERROR_REASONS,
  WeatherResultResponse,
} from './api.types';
import { CACHE_TAGS } from '@/config/constants';

const CACHE_TTL_SECONDS = 600; // 10 minutes
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const getCachedCity = unstable_cache(
  async (normalizedCity: string): Promise<CityResultResponse> => {
    const searchUrl = new URL(GEOCODING_API_URL);
    searchUrl.searchParams.set('name', normalizedCity);
    searchUrl.searchParams.set('count', '1');
    searchUrl.searchParams.set('format', 'json');

    const searchResponse = await fetch(searchUrl);

    if (!searchResponse.ok) {
      return { ok: false, data: null, reason: ERROR_REASONS.API_ERROR };
    }

    const searchResult = await searchResponse.json();
    const cityResult = searchResult.results?.[0] ?? null;

    if (!cityResult) {
      return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
    }

    return { ok: true, data: cityResult };
  },
  [CACHE_TAGS.CITY],
  {
    revalidate: CACHE_TTL_SECONDS,
    tags: [CACHE_TAGS.CITY],
  }
);

export const getCachedCurrentWeatherByLocation = unstable_cache(
  async (
    latitude: number,
    longitude: number
  ): Promise<WeatherResultResponse> => {
    const forecastUrl = new URL(FORECAST_API_URL);
    forecastUrl.searchParams.set('latitude', String(latitude));
    forecastUrl.searchParams.set('longitude', String(longitude));
    forecastUrl.searchParams.set(
      'current',
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,uv_index'
    );
    forecastUrl.searchParams.set('daily', 'sunrise,sunset');
    forecastUrl.searchParams.set('timezone', 'auto');
    forecastUrl.searchParams.set(
      'daily',
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max'
    );
    forecastUrl.searchParams.set('forecast_days', '3');

    const forecastResponse = await fetch(forecastUrl);

    if (!forecastResponse.ok) {
      return { ok: false, data: null, reason: ERROR_REASONS.API_ERROR };
    }

    const weatherData = await forecastResponse.json();

    if (!weatherData) {
      return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
    }

    return { ok: true, data: weatherData };
  },
  [CACHE_TAGS.WEATHER],
  {
    revalidate: CACHE_TTL_SECONDS,
    tags: [CACHE_TAGS.WEATHER],
  }
);
