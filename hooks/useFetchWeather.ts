'use client';

import { useEffect, startTransition } from 'react';
import { getWeatherByCoordinatesAction } from '@/api/actions';
import { useWeatherStore } from '@/store/useWeatherStore';

export const useFetchWeather = () => {
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const setIsLoading = useWeatherStore((state) => state.setIsLoading);
  const setWeatherError = useWeatherStore((state) => state.setWeatherError);
  const setWeather = useWeatherStore((state) => state.setWeather);

  useEffect(() => {
    if (selectedCity) {
      startTransition(async () => {
        setIsLoading(true);
        setWeatherError(null);

        const weatherData = await getWeatherByCoordinatesAction(
          selectedCity.latitude,
          selectedCity.longitude
        );

        if (!weatherData.ok) {
          setWeatherError(weatherData.reason ?? 'api_error');
          setIsLoading(false);
          return;
        }

        setWeather(weatherData.data);
        setIsLoading(false);
      });
    }
  }, [selectedCity, setWeatherError, setIsLoading, setWeather]);
};
