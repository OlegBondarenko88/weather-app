'use client';

import { fetchWeatherForCity } from '@/hooks/useFetchWeather';
import { getErrorMessage } from '@/helpers/errors';
import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';

export function WeatherStatus() {
  const isLoading = useWeatherStore((state) => state.isLoading);
  const weatherError = useWeatherStore((state) => state.weatherError);
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const { searching } = getLocale();

  const handleRetry = () => {
    if (!selectedCity || isLoading) {
      return;
    }

    void fetchWeatherForCity(selectedCity);
  };

  if (weatherError) {
    return (
      <div className='win98-window w-full' role='alert'>
        <div className='win98-title-bar'>{searching.errorTitle}</div>
        <div className='win98-window-body'>
          <p className='text-body font-bold'>{getErrorMessage(weatherError)}</p>
          {selectedCity ? (
            <button
              type='button'
              className='win98-button mt-stack-md'
              onClick={handleRetry}
              disabled={isLoading}
            >
              {searching.retry}
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className='win98-window w-full' role='status' aria-live='polite'>
        <div className='win98-title-bar'>{searching.searchingTitle}</div>
        <div className='win98-window-body'>
          <p className='text-body font-bold'>{searching.loadingMessage}</p>
        </div>
      </div>
    );
  }

  return null;
}
