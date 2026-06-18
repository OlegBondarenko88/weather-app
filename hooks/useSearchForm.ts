'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';

import { fetchCitiesByName } from '@/api/client';
import { CityResult } from '@/api/api.types';
import { getErrorMessage } from '@/helpers/errors';
import { ensureFavoriteCity } from '@/helpers/ensureFavoriteCity';
import { hasOnlyLatinCharacters } from '@/helpers/validation';
import { saveSelectedCity } from '@/helpers/selectedCityStorage';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';

const SEARCH_DEBOUNCE_MS = 400;

export function formatCityLabel(city: CityResult): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(', ');
}

export function useSearchForm() {
  const searchRequestId = useRef(0);
  const searchValueRef = useRef('');
  const cityForWeatherRef = useRef<CityResult | null>(null);
  const { citySearchForm } = getLocale();
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);

  const [searchValue, setSearchValue] = useState('');
  const [cities, setCities] = useState<CityResult[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCitiesLoading, setIsCitiesLoading] = useState(false);
  const [citiesError, setCitiesError] = useState<string | null>(null);
  const [cityForWeather, setCityForWeather] = useState<CityResult | null>(null);

  const debouncedValue = useDebouncedValue(searchValue, SEARCH_DEBOUNCE_MS);

  const showDropdown =
    isDropdownOpen && cities.length > 0 && !citiesError && !cityForWeather;
  const showCitiesLoading =
    isCitiesLoading && Boolean(searchValue.trim()) && !cityForWeather;

  const applySearch = useCallback(
    async (value: string, requestId: number) => {
      const normalizedValue = value.trim();

      if (!normalizedValue) {
        if (requestId === searchRequestId.current) {
          setCities([]);
          setIsCitiesLoading(false);
        }
        return;
      }

      if (!hasOnlyLatinCharacters(normalizedValue)) {
        if (requestId === searchRequestId.current) {
          setIsCitiesLoading(false);
        }
        return;
      }

      setCitiesError(null);

      try {
        const searchResult = await fetchCitiesByName(normalizedValue);
        const { ok, data, reason } = searchResult;

        if (requestId !== searchRequestId.current) {
          return;
        }

        if (cityForWeatherRef.current) {
          return;
        }

        if (normalizedValue !== searchValueRef.current.trim()) {
          return;
        }

        if (!ok) {
          setCities([]);
          setCitiesError(getErrorMessage(reason));
          return;
        }

        if (!data?.length) {
          setCities([]);
          setCitiesError(citySearchForm.emptyError);
          return;
        }

        setCities(data);

        if (requestId === searchRequestId.current) {
          setIsDropdownOpen(true);
        }
      } finally {
        if (requestId === searchRequestId.current) {
          setIsCitiesLoading(false);
        }
      }
    },
    [citySearchForm.emptyError]
  );

  const handleSelectCity = (city: CityResult) => {
    searchRequestId.current += 1;
    setSearchValue(city.name);
    setCityForWeather(city);
    setCities([]);
    setCitiesError(null);
    setIsCitiesLoading(false);
    setIsDropdownOpen(false);
  };

  const handleChange = (value: string) => {
    setSearchValue(value);
    setCityForWeather(null);
    setIsDropdownOpen(true);

    if (!value) {
      searchRequestId.current += 1;
      setCities([]);
      setCitiesError(null);
      setIsCitiesLoading(false);
      setIsDropdownOpen(false);
      return;
    }

    if (!hasOnlyLatinCharacters(value)) {
      setCities([]);
      setCitiesError(citySearchForm.latinOnlyError);
      setIsCitiesLoading(false);
      return;
    }

    setCitiesError(null);
    setIsCitiesLoading(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cityForWeather) {
      return;
    }

    searchRequestId.current += 1;
    saveSelectedCity(cityForWeather);
    setSelectedCity(cityForWeather);
    void ensureFavoriteCity(cityForWeather.name);
    setCities([]);
    setCitiesError(null);
    setIsCitiesLoading(false);
    setIsDropdownOpen(false);
  };

  const handleInputFocus = () => {
    if (cityForWeather || !searchValue.trim()) {
      return;
    }

    if (cities.length > 0) {
      setIsDropdownOpen(true);
    }
  };

  useEffect(() => {
    searchValueRef.current = searchValue;
  }, [searchValue]);

  useEffect(() => {
    if (!debouncedValue?.trim()) {
      searchRequestId.current += 1;
      return;
    }

    if (cityForWeather) {
      return;
    }

    const requestId = ++searchRequestId.current;
    applySearch(debouncedValue, requestId);
  }, [applySearch, debouncedValue, cityForWeather]);

  useEffect(() => {
    cityForWeatherRef.current = cityForWeather;
  }, [cityForWeather]);

  useEffect(() => {
    return useWeatherStore.subscribe((state, prevState) => {
      if (state.selectedCity?.id === prevState.selectedCity?.id) {
        return;
      }

      setSearchValue(state.selectedCity?.name ?? '');
      setCityForWeather(state.selectedCity);

      if (!state.selectedCity) {
        searchRequestId.current += 1;
        setCities([]);
        setCitiesError(null);
        setIsCitiesLoading(false);
        setIsDropdownOpen(false);
      }
    });
  }, []);

  return {
    citySearchForm,
    searchValue,
    cities,
    citiesError,
    cityForWeather,
    isCitiesLoading,
    showDropdown,
    showCitiesLoading,
    handleChange,
    handleSelectCity,
    handleSubmit,
    handleInputFocus,
  };
}
