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

export function CityLocationConfirm() {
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

  if (!pendingConfirmation) {
    return null;
  }

  const { locationConfirm } = getLocale();
  const message = locationConfirm.message.replace(
    '{city}',
    pendingConfirmation?.detectedCity.name ?? ''
  );

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
      <div
        className='win98-window w-full max-w-md'
        role='alertdialog'
        aria-modal='true'
        aria-labelledby='city-location-confirm-title'
        aria-describedby='city-location-confirm-message'
      >
        <div className='win98-title-bar' id='city-location-confirm-title'>
          {locationConfirm.title}
        </div>

        <div className='win98-window-body'>
          <p id='city-location-confirm-message' className='text-body font-bold'>
            {message}
          </p>

          <div className='mt-stack-md flex flex-col gap-inline-tight sm:flex-row'>
            <button
              type='button'
              className='win98-button flex-1'
              onClick={handleConfirm}
            >
              {locationConfirm.confirm}
            </button>
            <button
              type='button'
              className='win98-button flex-1'
              onClick={handleDeny}
            >
              {locationConfirm.deny}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
