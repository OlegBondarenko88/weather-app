import type {
  CitiesByNameResponse,
  CityResultResponse,
  WeatherMappedDataResponse,
} from './api.types';

async function parseJsonResponse<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}

export async function fetchCitiesByName(
  cityName: string
): Promise<CitiesByNameResponse> {
  const response = await fetch(
    `/api/cities?name=${encodeURIComponent(cityName)}`
  );

  return parseJsonResponse<CitiesByNameResponse>(response);
}

export async function fetchCityByCoordinates(
  latitude: number,
  longitude: number
): Promise<CityResultResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
  });
  const response = await fetch(`/api/cities?${params}`);

  return parseJsonResponse<CityResultResponse>(response);
}

export async function fetchWeatherByCoordinates(
  latitude: number,
  longitude: number,
  timeZone: string
): Promise<WeatherMappedDataResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    timezone: timeZone,
  });
  const response = await fetch(`/api/weather?${params}`);

  return parseJsonResponse<WeatherMappedDataResponse>(response);
}
