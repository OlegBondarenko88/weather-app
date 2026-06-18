import { apiClient } from '@/api/xhrService';
import type {
  CitiesByNameResponse,
  CityResultResponse,
  WeatherMappedDataResponse,
} from './api.types';

export type FavoriteCityRecord = {
  id: string;
  city_name: string;
  user_id: string;
  created_at: string;
};

type FavoritesResponse =
  | { ok: true; data: FavoriteCityRecord[] }
  | { ok: false; data: null; reason?: string };

type FavoriteMutationResponse =
  | { ok: true; data: FavoriteCityRecord | null }
  | { ok: false; data: null; reason?: string };

export async function fetchCitiesByName(
  cityName: string
): Promise<CitiesByNameResponse> {
  const { data } = await apiClient.get<CitiesByNameResponse>('/api/cities', {
    params: { name: cityName },
  });

  return data;
}

export async function fetchCityByCoordinates(
  latitude: number,
  longitude: number
): Promise<CityResultResponse> {
  const { data } = await apiClient.get<CityResultResponse>('/api/cities', {
    params: { latitude, longitude },
  });

  return data;
}

export async function fetchWeatherByCoordinates(
  latitude: number,
  longitude: number,
  timeZone: string
): Promise<WeatherMappedDataResponse> {
  const { data } = await apiClient.get<WeatherMappedDataResponse>(
    '/api/weather',
    {
      params: { latitude, longitude, timezone: timeZone },
    }
  );

  return data;
}

export async function fetchFavoriteCities(): Promise<FavoritesResponse> {
  const { data } = await apiClient.get<FavoritesResponse>('/api/favorites');

  return data;
}

export async function addFavoriteCity(
  cityName: string
): Promise<FavoriteMutationResponse> {
  const { data } = await apiClient.post<FavoriteMutationResponse>(
    '/api/favorites',
    { city_name: cityName }
  );

  return data;
}

export async function removeFavoriteCity(
  id: string
): Promise<FavoriteMutationResponse> {
  const { data } = await apiClient.delete<FavoriteMutationResponse>(
    '/api/favorites',
    { params: { id } }
  );

  return data;
}
