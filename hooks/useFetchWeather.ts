'use client';

import { useEffect, startTransition } from 'react';
import { getWeatherByCityNameAction } from '@/api/actions';
import { useWeatherStore } from '@/store/useWeatherStore';

export const useFetchWeather = () => {
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const setIsLoading = useWeatherStore((state) => state.setIsLoading);
  const setFetchError = useWeatherStore((state) => state.setFetchError);
  const setWeather = useWeatherStore((state) => state.setWeather);

  useEffect(() => {
    if (selectedCity) {
      startTransition(async () => {
        setIsLoading(true);
        setFetchError(null);

        const weatherData = await getWeatherByCityNameAction(selectedCity);

        if (!weatherData.ok) {
          setFetchError(weatherData.reason ?? 'api_error');
          setIsLoading(false);
          return;
        }

        setWeather(weatherData.data);
        setIsLoading(false);
      });
    }
  }, [selectedCity, setFetchError, setIsLoading, setWeather]);
};
