import { DailyData, ForecastDay, WeatherMappedData } from '@/api/api.types';
import { ROUTES } from '@/config/constants';

export function isActiveNavLink(pathname: string, href: string) {
  if (href === ROUTES.HOME) {
    return pathname === ROUTES.HOME;
  }

  return pathname.startsWith(href);
}

const WMO_TO_CONDITION: Record<number, string> = {
  0: 'Clear',
  1: 'Mostly sunny',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Fog',
  51: 'Light rain',
  53: 'Light rain',
  55: 'Light rain',
  56: 'Light rain',
  57: 'Light rain',
  61: 'Light rain',
  63: 'Light rain',
  65: 'Light rain',
  66: 'Light rain',
  67: 'Light rain',
  71: 'Snow',
  73: 'Snow',
  75: 'Snow',
  77: 'Snow',
  80: 'Rain',
  81: 'Rain',
  82: 'Rain',
  85: 'Snow',
  86: 'Snow',
  95: 'Thunderstorms',
  96: 'Thunderstorms',
  99: 'Thunderstorms',
};

export function weatherCodeToCondition(code: number): string {
  return WMO_TO_CONDITION[code] ?? 'Cloudy';
}

export function getConditionEmoji(weatherCode: number): string {
  const conditionEmoji: Record<string, string> = {
    sunny: '☀️',
    mostlySunny: '🌞',
    clear: '🌤️',
    partlyCloudy: '⛅',
    cloudy: '☁️',
    overcast: '🌥️',
    humid: '💧',
    lightRain: '🌧️',
    thunderstorms: '⛈️',
  };

  return conditionEmoji[weatherCodeToCondition(weatherCode)] ?? '🌈';
}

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
  current: WeatherMappedData
): WeatherRecommendationKey[] {
  const keys: WeatherRecommendationKey[] = [];
  const conditionKey = weatherCodeToCondition(current.weatherCode);

  if (current.apparentTemperature <= 10) {
    keys.push('wearJacket');
  }

  if (current.apparentTemperature >= 28) {
    keys.push('dressLight', 'stayHydrated');
  }

  if (current.apparentTemperature < current.temp - 2) {
    keys.push('feelsColder');
  }

  if (current.apparentTemperature > current.temp + 2) {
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

export const mapForecastData = (daily: DailyData): ForecastDay[] => {
  return daily.time.map((time, index) => ({
    date: time,
    tempMax: daily.temperature_2m_max[index],
    tempMin: daily.temperature_2m_min[index],
    weatherCode: daily.weather_code[index],
    uvIndexMax: daily.uv_index_max[index],
  }));
};
