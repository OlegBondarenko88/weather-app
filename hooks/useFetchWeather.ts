'use client';

import { useEffect, startTransition } from 'react';
import { fetchWeatherByCoordinates } from '@/api/client';
import type { CityResult } from '@/api/api.types';
import { ERROR_REASONS } from '@/api/api.types';
import { useWeatherStore } from '@/store/useWeatherStore';

type FetchWeatherOptions = {
  background?: boolean;
};

export async function fetchWeatherForCity(
  city: CityResult,
  options: FetchWeatherOptions = {}
) {
  const { background = false } = options;
  const { setIsLoading, setWeatherError, setWeather } =
    useWeatherStore.getState();

  if (!background) {
    setIsLoading(true);
    setWeatherError(null);
    setWeather(null);
  }

  try {
    const weatherData = await fetchWeatherByCoordinates(
      city.latitude,
      city.longitude,
      city.timezone
    );

    if (!weatherData.ok) {
      if (!background) {
        setWeather(null);
        setWeatherError(weatherData.reason ?? ERROR_REASONS.API_ERROR);
        setIsLoading(false);
      }

      return;
    }

    setWeather(weatherData.data);
    setWeatherError(null);

    if (!background) {
      setIsLoading(false);
    }
  } catch {
    if (!background) {
      setWeather(null);
      setWeatherError(ERROR_REASONS.NETWORK_ERROR);
      setIsLoading(false);
    }
  }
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
