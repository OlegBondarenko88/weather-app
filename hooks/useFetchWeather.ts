'use client';

import { useEffect, startTransition } from 'react';
import { getWeatherByCoordinatesAction } from '@/api/actions';
import type { CityResult } from '@/api/api.types';
import { useWeatherStore } from '@/store/useWeatherStore';

export async function fetchWeatherForCity(city: CityResult) {
  const { setIsLoading, setWeatherError, setWeather } =
    useWeatherStore.getState();

  setIsLoading(true);
  setWeatherError(null);

  const weatherData = await getWeatherByCoordinatesAction(
    city.latitude,
    city.longitude,
    city.timezone
  );

  if (!weatherData.ok) {
    setWeatherError(weatherData.reason ?? 'api_error');
    setIsLoading(false);
    return;
  }

  setWeather(weatherData.data);
  setIsLoading(false);
}

export const useFetchWeather = () => {
  const selectedCity = useWeatherStore((state) => state.selectedCity);

  useEffect(() => {
    if (selectedCity) {
      startTransition(() => {
        void fetchWeatherForCity(selectedCity);
      });
    }
  }, [selectedCity]);
};
