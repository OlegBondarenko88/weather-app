'use server';

import { mapForecastData } from '@/helpers/helpers';
import {
  getCachedCurrentWeatherByLocation,
  getCitiesByName,
  getCityByCoordinates,
} from './api';
import {
  CitiesByNameResponse,
  CityResultResponse,
  DailyData,
  ERROR_REASONS,
  WeatherMappedData,
  WeatherMappedDataResponse,
} from './api.types';

export const getCitiesByNameAction = async (
  cityName: string
): Promise<CitiesByNameResponse> => {
  const normalizedCityName = cityName.trim().toLowerCase();

  if (!normalizedCityName) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  return await getCitiesByName(normalizedCityName);
};

export const getCityByCoordinatesAction = async (
  latitude: number,
  longitude: number
): Promise<CityResultResponse> => {
  const cityResponse = await getCityByCoordinates(latitude, longitude);

  if (!cityResponse.ok) {
    return { ok: false, data: null, reason: cityResponse.reason };
  }

  const city = cityResponse.data?.[0] ?? null;

  if (!city) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  return { ok: true, data: city };
};

export const getWeatherByCoordinatesAction = async (
  latitude: number,
  longitude: number,
  timeZone: string
): Promise<WeatherMappedDataResponse> => {
  const weatherResponse = await getCachedCurrentWeatherByLocation(
    latitude,
    longitude,
    timeZone
  );

  if (!weatherResponse.ok) {
    return { ok: false, data: null, reason: weatherResponse.reason };
  }

  const weatherData = weatherResponse.data;

  if (!weatherData) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  const currentWeather: WeatherMappedData = {
    temp: weatherData.current?.temperature_2m,
    apparentTemperature: weatherData.current?.apparent_temperature,
    humidity: weatherData.current?.relative_humidity_2m,
    windSpeed: weatherData.current?.wind_speed_10m,
    sunrise: weatherData.daily?.sunrise[0],
    sunset: weatherData.daily?.sunset[0],
    uvIndex: weatherData.current?.weather_code,
    forecast: mapForecastData(weatherData.daily as DailyData, 1),
    weatherCode: weatherData.current?.weather_code,
  };

  return { ok: true, data: currentWeather };
};
