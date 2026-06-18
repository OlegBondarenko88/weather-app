import { mapForecastData } from '@/helpers/helpers';
import {
  DailyData,
  ERROR_REASONS,
  WeatherMappedData,
  WeatherMappedDataResponse,
  WeatherResultResponse,
} from './api.types';

export function mapWeatherToClientData(
  weatherResponse: WeatherResultResponse
): WeatherMappedDataResponse {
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
}
