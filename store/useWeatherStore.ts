import { create } from 'zustand';
import { CityResult, WeatherMappedData } from '@/api/api.types';

interface WeatherState {
  selectedCity: CityResult | null;
  weatherError: string | null;
  weather: WeatherMappedData | null;
  isLoading: boolean;
  setSelectedCity: (city: CityResult | null) => void;
  setWeatherError: (weatherError: string | null) => void;
  setWeather: (weather: WeatherMappedData | null) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  selectedCity: null,
  weather: null,
  isLoading: false,
  weatherError: null,
  setSelectedCity: (selectedCity: CityResult | null) => set({ selectedCity }),
  setWeatherError: (weatherError: string | null) => set({ weatherError }),
  setWeather: (weather: WeatherMappedData | null) => set({ weather: weather }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}));
