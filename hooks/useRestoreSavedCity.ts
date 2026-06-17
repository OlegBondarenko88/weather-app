'use client';

import { useEffect } from 'react';

import { loadSelectedCity } from '@/helpers/selectedCityStorage';
import { useWeatherStore } from '@/store/useWeatherStore';

export function useRestoreSavedCity() {
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);

  useEffect(() => {
    const savedCity = loadSelectedCity();

    if (savedCity) {
      setSelectedCity(savedCity);
    }
  }, [setSelectedCity]);
}
