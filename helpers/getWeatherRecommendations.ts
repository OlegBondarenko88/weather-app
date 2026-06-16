import { weatherConditionToKey } from '@/helpers/helpers';
import type { CurrentWeather } from '@/types/weatherTypes';

export type WeatherRecommendationKey =
  | 'wearJacket'
  | 'dressLight'
  | 'bringUmbrella'
  | 'useSunscreen'
  | 'stayHydrated'
  | 'windyOutside'
  | 'goodForWalk'
  | 'avoidEveningOut'
  | 'feelsColder'
  | 'feelsWarmer';

const rainyConditions = new Set(['lightRain', 'thunderstorms']);
const sunnyConditions = new Set(['sunny', 'mostlySunny', 'clear']);

export function getWeatherRecommendationKeys(
  current: CurrentWeather,
): WeatherRecommendationKey[] {
  const keys: WeatherRecommendationKey[] = [];
  const conditionKey = weatherConditionToKey(current.condition);

  if (current.feelsLike <= 10) {
    keys.push('wearJacket');
  }

  if (current.feelsLike >= 28) {
    keys.push('dressLight', 'stayHydrated');
  }

  if (current.feelsLike < current.temp - 2) {
    keys.push('feelsColder');
  }

  if (current.feelsLike > current.temp + 2) {
    keys.push('feelsWarmer');
  }

  if (rainyConditions.has(conditionKey)) {
    keys.push('bringUmbrella', 'avoidEveningOut');
  }

  if (current.uvIndex >= 6) {
    keys.push('useSunscreen');
  }

  if (current.windSpeed >= 20) {
    keys.push('windyOutside');
  }

  if (current.humidity >= 75) {
    keys.push('stayHydrated');
  }

  if (
    sunnyConditions.has(conditionKey) &&
    current.temp >= 15 &&
    current.temp <= 28
  ) {
    keys.push('goodForWalk');
  }

  return [...new Set(keys)];
}
