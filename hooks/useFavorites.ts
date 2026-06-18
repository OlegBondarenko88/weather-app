'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  fetchCitiesByName,
  fetchFavoriteCities,
  removeFavoriteCity,
  type FavoriteCityRecord,
} from '@/api/client';
import { ROUTES } from '@/config/constants';
import { getErrorMessage } from '@/helpers/errors';
import { saveSelectedCity } from '@/helpers/selectedCityStorage';
import { useWeatherStore } from '@/store/useWeatherStore';

export function useFavorites() {
  const router = useRouter();
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);
  const [favorites, setFavorites] = useState<FavoriteCityRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [viewingCityName, setViewingCityName] = useState<string | null>(null);

  const removeFavorite = async (id: string) => {
    setRemovingId(id);
    setError(null);

    try {
      const response = await removeFavoriteCity(id);

      if (!response.ok) {
        setError(getErrorMessage(response.reason));
        return;
      }

      setFavorites((current) =>
        current.filter((favorite) => favorite.id !== id)
      );
    } catch {
      setError(getErrorMessage('network_error'));
    } finally {
      setRemovingId(null);
    }
  };

  const openFavoriteCity = async (cityName: string) => {
    setViewingCityName(cityName);
    setError(null);

    try {
      const response = await fetchCitiesByName(cityName);

      if (!response.ok || !response.data?.length) {
        setError(getErrorMessage(response.reason ?? 'not_found'));
        return;
      }

      const normalizedCityName = cityName.trim().toLowerCase();
      const city =
        response.data.find(
          (item) => item.name.trim().toLowerCase() === normalizedCityName
        ) ?? response.data[0];

      saveSelectedCity(city);
      setSelectedCity(city);
      router.push(ROUTES.DETAILS);
    } catch {
      setError(getErrorMessage('network_error'));
    } finally {
      setViewingCityName(null);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadFavorites = async () => {
      try {
        const response = await fetchFavoriteCities();

        if (cancelled) {
          return;
        }

        if (!response.ok) {
          setFavorites([]);
          setError(getErrorMessage(response.reason));
          return;
        }

        setFavorites(response.data);
      } catch {
        if (cancelled) {
          return;
        }

        setFavorites([]);
        setError(getErrorMessage('network_error'));
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadFavorites();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    favorites,
    isLoading,
    error,
    removingId,
    viewingCityName,
    removeFavorite,
    openFavoriteCity,
  };
}
