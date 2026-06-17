'use client';

import { useEffect } from 'react';

import { WEATHER_REFRESH_INTERVAL_MS } from '@/config/constants';
import { fetchWeatherForCity } from '@/hooks/useFetchWeather';
import { useWeatherStore } from '@/store/useWeatherStore';

export const useBackgroundWeatherRefresh = () => {
  const selectedCity = useWeatherStore((state) => state.selectedCity);

  useEffect(() => {
    if (!selectedCity) {
      return;
    }

    let lastRefreshAt = Date.now();

    const refreshInBackground = () => {
      lastRefreshAt = Date.now();
      void fetchWeatherForCity(selectedCity, { background: true });
    };

    const intervalId = window.setInterval(
      refreshInBackground,
      WEATHER_REFRESH_INTERVAL_MS
    );

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') {
        return;
      }

      if (Date.now() - lastRefreshAt < WEATHER_REFRESH_INTERVAL_MS) {
        return;
      }

      refreshInBackground();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [selectedCity]);
};
