import { apiClient, getApiResponse } from '@/api/xhrService';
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

export type SearchHistoryRecord = {
  id: string;
  search_term: string;
  user_id: string;
  timestamp: string;
};

type FavoritesResponse =
  | { ok: true; data: FavoriteCityRecord[] }
  | { ok: false; data: null; reason?: string };

type FavoriteMutationResponse =
  | { ok: true; data: FavoriteCityRecord | null }
  | { ok: false; data: null; reason?: string };

type SearchHistoryResponse =
  | { ok: true; data: SearchHistoryRecord[] }
  | { ok: false; data: null; reason?: string };

type SearchHistoryMutationResponse =
  | { ok: true; data: SearchHistoryRecord | null }
  | { ok: false; data: null; reason?: string };

export async function fetchCitiesByName(
  cityName: string
): Promise<CitiesByNameResponse> {
  return getApiResponse(() =>
    apiClient.get<CitiesByNameResponse>('/api/cities', {
      params: { name: cityName },
    })
  );
}

export async function fetchCityByCoordinates(
  latitude: number,
  longitude: number
): Promise<CityResultResponse> {
  return getApiResponse(() =>
    apiClient.get<CityResultResponse>('/api/cities', {
      params: { latitude, longitude },
    })
  );
}

export async function fetchWeatherByCoordinates(
  latitude: number,
  longitude: number,
  timeZone: string
): Promise<WeatherMappedDataResponse> {
  return getApiResponse(() =>
    apiClient.get<WeatherMappedDataResponse>('/api/weather', {
      params: { latitude, longitude, timezone: timeZone },
    })
  );
}

export async function fetchFavoriteCities(): Promise<FavoritesResponse> {
  return getApiResponse(() =>
    apiClient.get<FavoritesResponse>('/api/favorites')
  );
}

export async function addFavoriteCity(
  cityName: string
): Promise<FavoriteMutationResponse> {
  return getApiResponse(() =>
    apiClient.post<FavoriteMutationResponse>('/api/favorites', {
      city_name: cityName,
    })
  );
}

export async function removeFavoriteCity(
  id: string
): Promise<FavoriteMutationResponse> {
  return getApiResponse(() =>
    apiClient.delete<FavoriteMutationResponse>('/api/favorites', {
      params: { id },
    })
  );
}

export async function fetchSearchHistory(): Promise<SearchHistoryResponse> {
  return getApiResponse(() =>
    apiClient.get<SearchHistoryResponse>('/api/search-history')
  );
}

export async function addSearchHistory(
  searchTerm: string
): Promise<SearchHistoryMutationResponse> {
  return getApiResponse(() =>
    apiClient.post<SearchHistoryMutationResponse>('/api/search-history', {
      search_term: searchTerm,
    })
  );
}

export async function removeSearchHistory(
  id: string
): Promise<SearchHistoryMutationResponse> {
  return getApiResponse(() =>
    apiClient.delete<SearchHistoryMutationResponse>('/api/search-history', {
      params: { id },
    })
  );
}
