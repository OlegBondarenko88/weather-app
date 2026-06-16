export type CurrentWeather = {
  temp: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
};

export type ForecastDay = {
  date: string;
  dayLabel: string;
  high: number;
  low: number;
  condition: string;
};

export type WeatherData = {
  city: string;
  country: string;
  current: CurrentWeather;
  forecast: ForecastDay[];
};
