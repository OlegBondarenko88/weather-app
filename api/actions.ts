'use server';

import { mapForecastData } from '@/helpers/helpers';
import { getCachedCity, getCachedCurrentWeatherByLocation } from './api';
import {
  DailyData,
  ERROR_REASONS,
  WeatherMappedData,
  WeatherMappedDataResponse,
} from './api.types';

export async function getWeatherByCityNameAction(
  cityName: string
): Promise<WeatherMappedDataResponse> {
  const normalizedCityName = cityName.trim().toLowerCase();

  if (!normalizedCityName) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  const cityData = await getCachedCity(normalizedCityName);

  if (!cityData.ok) {
    return { ok: false, data: null, reason: cityData.reason };
  }

  if (!cityData.data) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  const { latitude, longitude } = cityData.data;

  const weatherResponse = await getCachedCurrentWeatherByLocation(
    latitude,
    longitude
  );

  if (!weatherResponse.ok) {
    return { ok: false, data: null, reason: weatherResponse.reason };
  }

  const weatherData = weatherResponse.data;

  if (!weatherData) {
    return { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND };
  }

  const currentWeather: WeatherMappedData = {
    city: cityData.data.name,
    temp: weatherData.current?.temperature_2m,
    apparentTemperature: weatherData.current?.apparent_temperature,
    humidity: weatherData.current?.relative_humidity_2m,
    windSpeed: weatherData.current?.wind_speed_10m,
    sunrise: weatherData.daily?.sunrise[0],
    sunset: weatherData.daily?.sunset[0],
    uvIndex: weatherData.current?.weather_code,
    forecast: mapForecastData(weatherData.daily as DailyData),
    weatherCode: weatherData.current?.weather_code,
  };

  return { ok: true, data: currentWeather };
}
