'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';

import {
  getCitiesByNameAction,
  getWeatherByCoordinatesAction,
} from '@/api/actions';
import { CityResult } from '@/api/api.types';
import { hasOnlyLatinCharacters } from '@/helpers/validation';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';

const SEARCH_DEBOUNCE_MS = 400;

function formatCityLabel(city: CityResult): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(', ');
}

export function CitySearchForm() {
  const searchRequestId = useRef(0);
  const searchValueRef = useRef('');
  const { citySearchForm } = getLocale();
  const [searchValue, setSearchValue] = useState('');
  const [cities, setCities] = useState<CityResult[]>([]);
  const cityForWeatherRef = useRef<CityResult | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCitiesLoading, setIsCitiesLoading] = useState(false);
  const setWeather = useWeatherStore((state) => state.setWeather);
  const setIsLoading = useWeatherStore((state) => state.setIsLoading);
  const [citiesError, setCitiesError] = useState<string | null>(null);
  const setWeatherError = useWeatherStore((state) => state.setWeatherError);
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);
  const debouncedValue = useDebouncedValue(searchValue, SEARCH_DEBOUNCE_MS);
  const [cityForWeather, setCityForWeather] = useState<CityResult | null>(null);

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
        const searchResult = await getCitiesByNameAction(normalizedValue);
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
          setCitiesError(reason ?? 'api_error');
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cityForWeather) {
      return;
    }

    searchRequestId.current += 1;
    setIsLoading(true);
    setSelectedCity(cityForWeather);
    setCities([]);
    setCitiesError(null);
    setIsCitiesLoading(false);
    setIsDropdownOpen(false);

    const weatherData = await getWeatherByCoordinatesAction(
      cityForWeather.latitude,
      cityForWeather.longitude,
      cityForWeather.timezone
    );

    if (!weatherData.ok) {
      setWeatherError(weatherData.reason ?? 'api_error');
      setIsLoading(false);
      return;
    }

    setWeather(weatherData.data);
    setIsLoading(false);
  };

  useEffect(() => {
    searchValueRef.current = searchValue;
  }, [searchValue]);

  useEffect(() => {
    if (!debouncedValue?.trim()) {
      searchRequestId.current += 1;
      setCities([]);
      setIsDropdownOpen(false);
      setIsCitiesLoading(false);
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
    });
  }, []);

  return (
    <form className='win98-window w-full' onSubmit={handleSubmit}>
      <div className='win98-title-bar'>{citySearchForm.label}</div>
      <div className='win98-window-body'>
        <div className='relative flex flex-col gap-stack-md sm:flex-row'>
          <div className='relative flex-1'>
            <input
              id='city-search'
              type='search'
              value={searchValue}
              onChange={(event) => handleChange(event.target.value)}
              onFocus={() => {
                if (cityForWeather || !searchValue.trim()) {
                  return;
                }

                if (cities.length > 0) {
                  setIsDropdownOpen(true);
                }
              }}
              placeholder={citySearchForm.placeholder}
              className='win98-input w-full'
              role='combobox'
              aria-expanded={showDropdown || showCitiesLoading}
              aria-busy={isCitiesLoading}
              aria-controls='city-search-listbox'
              aria-autocomplete='list'
              aria-invalid={citiesError ? true : undefined}
              aria-describedby={
                citiesError
                  ? 'city-search-error'
                  : showCitiesLoading
                  ? 'city-search-loading'
                  : undefined
              }
            />

            {showCitiesLoading && (
              <div
                id='city-search-loading'
                role='status'
                aria-live='polite'
                className='win98-sunken absolute top-full right-0 left-0 z-10 mt-1 bg-white px-card-x py-card-y'
              >
                <p className='text-body'>{citySearchForm.searching}</p>
              </div>
            )}

            {showDropdown && !showCitiesLoading && (
              <ul
                id='city-search-listbox'
                role='listbox'
                className='win98-sunken absolute top-full right-0 left-0 z-10 mt-1 max-h-56 overflow-y-auto bg-white'
              >
                {cities.map((city) => {
                  const isSelected =
                    city.name.toLowerCase() ===
                    searchValue.trim().toLowerCase();

                  return (
                    <li key={city.id} role='option' aria-selected={isSelected}>
                      <button
                        type='button'
                        className='w-full px-card-x py-card-y text-left text-body hover:bg-(--win98-highlight) hover:text-white'
                        onClick={() => handleSelectCity(city)}
                      >
                        {formatCityLabel(city)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type='submit'
            className='win98-button'
            disabled={!cityForWeather || isCitiesLoading}
          >
            {citySearchForm.button}
          </button>
        </div>

        {citiesError && (
          <p
            id='city-search-error'
            className='mt-stack-md text-body font-bold'
            role='alert'
          >
            {citiesError}
          </p>
        )}
      </div>
    </form>
  );
}
