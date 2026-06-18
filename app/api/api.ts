import { unstable_cache } from 'next/cache';
import { getForecastDailyDateRange } from '@/helpers/helpers';
import { safeFetch } from '@/api/xhrService';
import {
  CitiesByNameResponse,
  CityResult,
  ERROR_REASONS,
  WeatherResultResponse,
} from './api.types';
import { CACHE_TAGS } from '@/config/constants';

const CACHE_TTL_SECONDS = 600; // 10 minutes
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';
const NOMINATIM_API_URL = 'https://nominatim.openstreetmap.org/reverse';
const NOMINATIM_USER_AGENT = 'Weather98/1.0';

function getDistanceKm(
  latitudeA: number,
  longitudeA: number,
  latitudeB: number,
  longitudeB: number
): number {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const deltaLatitude = toRadians(latitudeB - latitudeA);
  const deltaLongitude = toRadians(longitudeB - longitudeA);
  const latitudeARadians = toRadians(latitudeA);
  const latitudeBRadians = toRadians(latitudeB);
  const haversine =
    Math.sin(deltaLatitude / 2) ** 2 +
    Math.cos(latitudeARadians) *
      Math.cos(latitudeBRadians) *
      Math.sin(deltaLongitude / 2) ** 2;

  return (
    earthRadiusKm *
    2 *
    Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine))
  );
}

async function reverseGeocodeCoordinates(
  latitude: number,
  longitude: number
): Promise<{ name: string; countryCode?: string } | null> {
  const reverseUrl = new URL(NOMINATIM_API_URL);
  reverseUrl.searchParams.set('lat', String(latitude));
  reverseUrl.searchParams.set('lon', String(longitude));
  reverseUrl.searchParams.set('format', 'json');
  reverseUrl.searchParams.set('addressdetails', '1');

  const fetchResult = await safeFetch(reverseUrl, {
    headers: {
      'User-Agent': NOMINATIM_USER_AGENT,
      'Accept-Language': 'en',
    },
  });

  if (!fetchResult.ok) {
    return null;
  }

  const response = fetchResult.response;

  if (response.status < 200 || response.status >= 300) {
    return null;
  }

  const data = response.data;
  const address = data.address;

  if (!address) {
    return null;
  }

  const name =
    address.city ||
    address.town ||
    address.village ||
    address.municipality ||
    address.county;

  if (!name) {
    return null;
  }

  return {
    name,
    countryCode: address.country_code?.toUpperCase(),
  };
}

export const getCityByCoordinates = async (
  latitude: number,
  longitude: number
): Promise<CitiesByNameResponse> => {
  const location = await reverseGeocodeCoordinates(latitude, longitude);

  if (!location) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  const searchUrl = new URL(GEOCODING_API_URL);
  searchUrl.searchParams.set('name', location.name);
  searchUrl.searchParams.set('count', '10');
  searchUrl.searchParams.set('format', 'json');

  if (location.countryCode) {
    searchUrl.searchParams.set('countryCode', location.countryCode);
  }

  const searchFetchResult = await safeFetch(searchUrl);

  if (!searchFetchResult.ok) {
    return { ok: false, data: null, reason: searchFetchResult.reason };
  }

  const searchResponse = searchFetchResult.response;

  if (searchResponse.status < 200 || searchResponse.status >= 300) {
    return { ok: false, data: null, reason: ERROR_REASONS.API_ERROR };
  }

  const searchResult = searchResponse.data;
  const cityResults = (searchResult.results ?? null) as CityResult[] | null;

  if (!cityResults?.length) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  const closestCity = cityResults.reduce((closest, city) => {
    const closestDistance = getDistanceKm(
      latitude,
      longitude,
      closest.latitude,
      closest.longitude
    );
    const cityDistance = getDistanceKm(
      latitude,
      longitude,
      city.latitude,
      city.longitude
    );

    return cityDistance < closestDistance ? city : closest;
  });

  return { ok: true, data: [closestCity] };
};

export const getCitiesByName = async (
  normalizedCity: string
): Promise<CitiesByNameResponse> => {
  const searchUrl = new URL(GEOCODING_API_URL);
  searchUrl.searchParams.set('name', normalizedCity);
  searchUrl.searchParams.set('count', '10');
  searchUrl.searchParams.set('format', 'json');

  const searchFetchResult = await safeFetch(searchUrl);

  if (!searchFetchResult.ok) {
    return { ok: false, data: null, reason: searchFetchResult.reason };
  }

  const searchResponse = searchFetchResult.response;

  if (searchResponse.status < 200 || searchResponse.status >= 300) {
    return { ok: false, data: null, reason: ERROR_REASONS.API_ERROR };
  }

  const searchResult = searchResponse.data;
  const cityResults = searchResult.results ?? null;

  return { ok: true, data: cityResults };
};

export const getCachedCurrentWeatherByLocation = unstable_cache(
  async (
    latitude: number,
    longitude: number,
    timeZone: string
  ): Promise<WeatherResultResponse> => {
    const { start_date, end_date } = getForecastDailyDateRange(timeZone);
    const forecastUrl = new URL(FORECAST_API_URL);
    forecastUrl.searchParams.set('latitude', String(latitude));
    forecastUrl.searchParams.set('longitude', String(longitude));
    forecastUrl.searchParams.set(
      'current',
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,uv_index'
    );
    forecastUrl.searchParams.set('timezone', 'auto');
    forecastUrl.searchParams.set(
      'daily',
      'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max'
    );
    forecastUrl.searchParams.set('start_date', start_date);
    forecastUrl.searchParams.set('end_date', end_date);

    const forecastFetchResult = await safeFetch(forecastUrl);

    if (!forecastFetchResult.ok) {
      return { ok: false, data: null, reason: forecastFetchResult.reason };
    }

    const forecastResponse = forecastFetchResult.response;

    if (forecastResponse.status < 200 || forecastResponse.status >= 300) {
      return { ok: false, data: null, reason: ERROR_REASONS.API_ERROR };
    }

    const weatherData = forecastResponse.data;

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
