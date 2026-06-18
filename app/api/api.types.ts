export interface CityResult {
  admin1: string;
  admin1_id: number;
  country: string;
  country_code: string;
  country_id: number;
  elevation: number;
  feature_code: string;
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  population: number;
  timezone: string;
}

export interface DailyData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  sunrise: string[];
  sunset: string[];
  uv_index_max: number[];
}

export interface ForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  weatherCode: number;
  uvIndexMax: number;
}

export enum ERROR_REASONS {
  NOT_FOUND = 'not_found',
  API_ERROR = 'api_error',
  NETWORK_ERROR = 'network_error',
}

export interface BaseResponse {
  ok: boolean;
  reason?: ERROR_REASONS;
}

export interface CitiesByNameResponse extends BaseResponse {
  data: CityResult[] | null;
}

export interface CityResultResponse extends BaseResponse {
  data: CityResult | null;
}

export interface WeatherResultResponse extends BaseResponse {
  data: {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;
    current_units: {
      time: string;
      interval: string;
      temperature_2m: string;
      apparent_temperature: string;
      relative_humidity_2m: string;
      wind_speed_10m: string;
      weather_code: string;
    };
    current: {
      time: string;
      interval: number;
      temperature_2m: number;
      apparent_temperature: number;
      relative_humidity_2m: number;
      wind_speed_10m: number;
      weather_code: number;
    };
    daily_units: { time: string; sunrise: string; sunset: string };
    daily: {
      time: string[];
      sunrise: string[];
      sunset: string[];
    };
  } | null;
}

export interface WeatherMappedData {
  temp: number;
  apparentTemperature: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  sunrise: string;
  sunset: string;
  uvIndex: number;
  forecast: ForecastDay[];
}

export interface WeatherMappedDataResponse extends BaseResponse {
  data: WeatherMappedData | null;
}
