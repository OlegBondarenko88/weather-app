import { create } from 'zustand';
import { ForecastDay, WeatherMappedData } from '@/api/api.types';

interface WeatherState {
  selectedCity: string;
  isSearching: boolean;
  searchError: string | null;
  weather: WeatherMappedData | null;
  forecast: ForecastDay[] | null;
  isLoading: boolean;
  fetchError: string | null;
  setFetchError: (fetchError: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setSelectedCity: (city: string) => void;
  setIsSearching: (isSearching: boolean) => void;
  setSearchError: (searchError: string | null) => void;
  setWeather: (weather: WeatherMappedData | null) => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  selectedCity: '',
  isSearching: false,
  searchError: null,
  weather: null,
  forecast: null,
  isLoading: false,
  fetchError: null,
  setFetchError: (fetchError: string | null) => set({ fetchError }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
  setSelectedCity: (selectedCity) => set({ selectedCity }),
  setIsSearching: (isSearching: boolean) => set({ isSearching }),
  setSearchError: (searchError: string | null) => set({ searchError }),
  setWeather: (weather: WeatherMappedData | null) => set({ weather: weather }),
}));
