'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';

import {
  fetchCitiesByName,
  fetchSearchHistory,
  removeSearchHistory,
} from '@/api/client';
import type { SearchHistoryRecord } from '@/api/client';
import { CityResult } from '@/api/api.types';
import { SEARCH_DEBOUNCE_MS } from '@/config/constants';
import { getErrorMessage } from '@/helpers/errors';
import { ensureSearchHistory } from '@/helpers/ensureSearchHistory';
import { hasOnlyLatinCharacters } from '@/helpers/validation';
import { saveSelectedCity } from '@/helpers/selectedCityStorage';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';

export function formatCityLabel(city: CityResult): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(', ');
}

export function useSearchForm() {
  const searchRequestId = useRef(0);
  const searchValueRef = useRef('');
  const cityForWeatherRef = useRef<CityResult | null>(null);
  const comboboxRef = useRef<HTMLDivElement>(null);
  const { citySearchForm } = getLocale();
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);

  const [searchValue, setSearchValue] = useState('');
  const [cities, setCities] = useState<CityResult[]>([]);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryRecord[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCitiesLoading, setIsCitiesLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [removingHistoryId, setRemovingHistoryId] = useState<string | null>(null);
  const [citiesError, setCitiesError] = useState<string | null>(null);
  const [cityForWeather, setCityForWeather] = useState<CityResult | null>(null);

  const debouncedValue = useDebouncedValue(searchValue, SEARCH_DEBOUNCE_MS);
  const hasSearchQuery = Boolean(searchValue.trim());

  const showSearchDropdown =
    isDropdownOpen &&
    hasSearchQuery &&
    cities.length > 0 &&
    !citiesError &&
    !cityForWeather;
  const showHistoryDropdown =
    isDropdownOpen &&
    !hasSearchQuery &&
    searchHistory.length > 0 &&
    !cityForWeather &&
    !isHistoryLoading;
  const showCitiesLoading =
    isDropdownOpen && isCitiesLoading && hasSearchQuery && !cityForWeather;
  const showHistoryLoading =
    isDropdownOpen && isHistoryLoading && !hasSearchQuery && !cityForWeather;
  const isDropdownVisible =
    showSearchDropdown ||
    showHistoryDropdown ||
    showCitiesLoading ||
    showHistoryLoading;

  const loadSearchHistory = useCallback(async () => {
    setIsHistoryLoading(true);

    try {
      const historyResponse = await fetchSearchHistory();

      if (historyResponse.ok && historyResponse.data.length > 0) {
        setSearchHistory(historyResponse.data);
        setIsDropdownOpen(true);
        return;
      }

      setSearchHistory([]);
    } finally {
      setIsHistoryLoading(false);
    }
  }, []);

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

  const handleSelectHistory = (searchTerm: string) => {
    handleChange(searchTerm);
  };

  const handleRemoveHistory = async (id: string) => {
    setRemovingHistoryId(id);

    try {
      const response = await removeSearchHistory(id);

      if (!response.ok) {
        return;
      }

      setSearchHistory((current) => {
        const nextHistory = current.filter((entry) => entry.id !== id);

        if (nextHistory.length === 0) {
          setIsDropdownOpen(false);
        }

        return nextHistory;
      });
    } finally {
      setRemovingHistoryId(null);
    }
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
      void loadSearchHistory();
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
    void ensureSearchHistory(cityForWeather.name);
    setCities([]);
    setCitiesError(null);
    setIsCitiesLoading(false);
    setIsDropdownOpen(false);
  };

  const handleInputFocus = () => {
    if (cityForWeather) {
      return;
    }

    if (!searchValue.trim()) {
      void loadSearchHistory();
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
    if (!isDropdownVisible) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) {
        return;
      }

      if (comboboxRef.current?.contains(target)) {
        return;
      }

      setIsDropdownOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isDropdownVisible]);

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
    comboboxRef,
    searchValue,
    cities,
    searchHistory,
    citiesError,
    cityForWeather,
    isCitiesLoading,
    isHistoryLoading,
    removingHistoryId,
    isDropdownVisible,
    showSearchDropdown,
    showHistoryDropdown,
    showCitiesLoading,
    showHistoryLoading,
    handleChange,
    handleSelectCity,
    handleSelectHistory,
    handleRemoveHistory,
    handleSubmit,
    handleInputFocus,
  };
}
