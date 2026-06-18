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

const CONDITION_TO_EMOJI: Record<string, string> = {
  sunny: '☀️',
  mostlySunny: '🌞',
  clear: '🌤️',
  partlyCloudy: '⛅',
  cloudy: '☁️',
  overcast: '🌥️',
  fog: '🌫️',
  humid: '💧',
  lightRain: '🌧️',
  rain: '🌧️',
  snow: '❄️',
  thunderstorms: '⛈️',
};

export function weatherConditionToKey(condition: string): string {
  const words = condition
    .trim()
    .toLowerCase()
    .split(/[\s_-]+/)
    .filter(Boolean);

  if (!words.length) {
    return '';
  }

  return words
    .map((word, index) =>
      index === 0 ? word : `${word.charAt(0).toUpperCase()}${word.slice(1)}`
    )
    .join('');
}

export function weatherCodeToConditionKey(code: number): string {
  return weatherConditionToKey(weatherCodeToCondition(code));
}

export function weatherCodeToCondition(code: number): string {
  return WMO_TO_CONDITION[code] ?? 'Cloudy';
}

export function getConditionEmoji(weatherCode: number): string {
  const conditionKey = weatherCodeToConditionKey(weatherCode);

  return CONDITION_TO_EMOJI[conditionKey] ?? '🌈';
}

export type WeatherRecommendationKey =
  | 'wearJacket'
  | 'wearSunglasses'
  | 'dressLight'
  | 'bringUmbrella'
  | 'useSunscreen'
  | 'stayHydrated'
  | 'windyOutside'
  | 'goodForWalk'
  | 'avoidEveningOut'
  | 'feelsColder'
  | 'feelsWarmer';

const rainyConditions = new Set(['lightRain', 'rain', 'thunderstorms']);
const sunnyConditions = new Set(['sunny', 'mostlySunny', 'clear']);

export function getWeatherRecommendationKeys(
  current: WeatherMappedData
): WeatherRecommendationKey[] {
  const keys: WeatherRecommendationKey[] = [];
  const conditionKey = weatherCodeToConditionKey(current.weatherCode);

  if (current.temp < 10) {
    keys.push('wearJacket');
  }

  if (current.temp > 25 && sunnyConditions.has(conditionKey)) {
    keys.push('wearSunglasses');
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

export function getUserTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const parts = Object.fromEntries(
    formatter
      .formatToParts(date)
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, part.value])
  );

  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second)
  );

  return asUtc - date.getTime();
}

function zonedDateTimeToUtc(isoLocalDateTime: string, timeZone: string): Date {
  const [datePart, timePart = '00:00'] = isoLocalDateTime.split('T');
  const [year, month, day] = datePart.split('-').map(Number);
  const [hour, minute, second = 0] = timePart.split(':').map(Number);

  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const offset = getTimeZoneOffsetMs(new Date(utcGuess), timeZone);

  return new Date(utcGuess - offset);
}

export function formatSunTimeForUser(
  isoLocalDateTime: string,
  sourceTimeZone: string,
  targetTimeZone = getUserTimeZone()
): string {
  const instant = zonedDateTimeToUtc(isoLocalDateTime, sourceTimeZone);

  return new Intl.DateTimeFormat(undefined, {
    timeZone: targetTimeZone,
    hour: '2-digit',
    minute: '2-digit',
  }).format(instant);
}

export function formatCurrentDate(timeZone: string): string {
  return new Intl.DateTimeFormat(undefined, {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date());
}

export function formatForecastDate(
  isoDate: string,
  timeZone = getUserTimeZone()
): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day, 12));

  return new Intl.DateTimeFormat(undefined, {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getIsoDateInTimeZone(
  timeZone: string,
  dayOffset = 0,
  baseDate = new Date()
): string {
  const target = new Date(baseDate.getTime() + dayOffset * 86_400_000);

  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(target);
}

export function getForecastDailyDateRange(timeZone: string) {
  return {
    start_date: getIsoDateInTimeZone(timeZone, 0),
    end_date: getIsoDateInTimeZone(timeZone, 3),
  };
}

export const mapForecastData = (
  daily: DailyData,
  skipDays = 1
): ForecastDay[] => {
  return daily.time.slice(skipDays).map((time, index) => {
    const dayIndex = index + skipDays;

    return {
      date: time,
      tempMax: daily.temperature_2m_max[dayIndex],
      tempMin: daily.temperature_2m_min[dayIndex],
      weatherCode: daily.weather_code[dayIndex],
      uvIndexMax: daily.uv_index_max[dayIndex],
    };
  });
};
