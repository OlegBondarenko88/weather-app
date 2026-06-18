'use client';

import { useEffect, useState } from 'react';

import { fetchCityByCoordinates } from '@/api/client';
import type { CityResult } from '@/api/api.types';
import { ensureFavoriteCity } from '@/helpers/ensureFavoriteCity';
import { getBrowserCoordinates } from '@/helpers/geolocation';
import {
  loadSelectedCity,
  saveSelectedCity,
} from '@/helpers/selectedCityStorage';
import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';

type PendingCityConfirmation = {
  detectedCity: CityResult;
  savedCity: CityResult | null;
};

export function useCityLocationConfirm() {
  const { locationConfirm } = getLocale();
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);
  const [pendingConfirmation, setPendingConfirmation] =
    useState<PendingCityConfirmation | null>(null);

  const handleConfirm = () => {
    if (!pendingConfirmation) {
      return;
    }

    const { detectedCity } = pendingConfirmation;

    saveSelectedCity(detectedCity);
    setSelectedCity(detectedCity);
    void ensureFavoriteCity(detectedCity.name);
    setPendingConfirmation(null);
  };

  const handleDeny = () => {
    if (!pendingConfirmation) {
      return;
    }

    if (pendingConfirmation.savedCity) {
      setSelectedCity(pendingConfirmation.savedCity);
    }

    setPendingConfirmation(null);
  };

  useEffect(() => {
    if (useWeatherStore.getState().selectedCity) {
      return;
    }

    let cancelled = false;

    async function resolveInitialCity() {
      const savedCity = loadSelectedCity();
      const coordinates = await getBrowserCoordinates();

      if (cancelled) {
        return;
      }

      if (coordinates) {
        const cityResponse = await fetchCityByCoordinates(
          coordinates.latitude,
          coordinates.longitude
        );

        if (cancelled) {
          return;
        }

        if (cityResponse.ok && cityResponse.data) {
          const detectedCity = cityResponse.data;

          if (!savedCity || savedCity.id !== detectedCity.id) {
            setPendingConfirmation({ detectedCity, savedCity });
            return;
          }

          saveSelectedCity(detectedCity);
          setSelectedCity(detectedCity);
          void ensureFavoriteCity(detectedCity.name);
          return;
        }
      }

      if (savedCity) {
        setSelectedCity(savedCity);
      }
    }

    void resolveInitialCity();

    return () => {
      cancelled = true;
    };
  }, [setSelectedCity]);

  const message = pendingConfirmation
    ? locationConfirm.message.replace(
        '{city}',
        pendingConfirmation.detectedCity.name
      )
    : null;

  return {
    isOpen: Boolean(pendingConfirmation),
    locationConfirm,
    message,
    handleConfirm,
    handleDeny,
  };
}
