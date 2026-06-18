'use client';

import { useCallback, useEffect, useState } from 'react';

import { addFavoriteCity, fetchFavoriteCities } from '@/api/client';
import { getErrorMessage } from '@/helpers/errors';

export function useAddFavorite(cityName: string | undefined) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isChecking, setIsChecking] = useState(Boolean(cityName));
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addToFavorites = useCallback(async () => {
    if (!cityName || isFavorite || isSaving || isChecking) {
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const response = await addFavoriteCity(cityName);

      if (!response.ok) {
        setError(getErrorMessage(response.reason));
        return;
      }

      setIsFavorite(true);
    } catch {
      setError(getErrorMessage('network_error'));
    } finally {
      setIsSaving(false);
    }
  }, [cityName, isChecking, isFavorite, isSaving]);

  useEffect(() => {
    let cancelled = false;

    const checkFavorite = async () => {
      if (!cityName) {
        if (!cancelled) {
          setIsFavorite(false);
          setIsChecking(false);
          setError(null);
        }
        return;
      }

      setIsChecking(true);
      setError(null);

      try {
        const response = await fetchFavoriteCities();

        if (cancelled) {
          return;
        }

        if (!response.ok) {
          setIsFavorite(false);
          setError(getErrorMessage(response.reason));
          return;
        }

        const normalizedCityName = cityName.trim().toLowerCase();
        const isAlreadyFavorite = response.data.some(
          (favorite) =>
            favorite.city_name.trim().toLowerCase() === normalizedCityName
        );

        setIsFavorite(isAlreadyFavorite);
      } catch {
        if (!cancelled) {
          setIsFavorite(false);
          setError(getErrorMessage('network_error'));
        }
      } finally {
        if (!cancelled) {
          setIsChecking(false);
        }
      }
    };

    void checkFavorite();

    return () => {
      cancelled = true;
    };
  }, [cityName]);

  return {
    isFavorite,
    isChecking,
    isSaving,
    error,
    addToFavorites,
  };
}
