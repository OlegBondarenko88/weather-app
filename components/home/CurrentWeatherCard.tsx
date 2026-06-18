'use client';

import {
  formatCurrentDate,
  getConditionEmoji,
  weatherCodeToCondition,
} from '@/helpers/helpers';
import { useAddFavorite } from '@/hooks/useAddFavorite';
import { StatBubble } from './StatBubble';
import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

export function CurrentWeatherCard() {
  const weather = useWeatherStore((state) => state.weather);
  const city = useWeatherStore((state) => state.selectedCity);
  const isLoading = useWeatherStore((state) => state.isLoading);
  const weatherError = useWeatherStore((state) => state.weatherError);
  const { isFavorite, isChecking, isSaving, error, addToFavorites } =
    useAddFavorite(city?.name);

  if (!weather || !city || isLoading || weatherError) {
    return null;
  }

  const { temp, apparentTemperature, humidity, windSpeed, weatherCode } =
    weather;

  const { currentWeather } = getLocale();
  const emoji = getConditionEmoji(weatherCode);
  const todayDate = formatCurrentDate(city.timezone);
  const favoriteButtonLabel = isFavorite
    ? currentWeather.inFavorites
    : isSaving
      ? currentWeather.savingFavorite
      : currentWeather.addToFavorites;

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar flex items-center justify-between gap-inline-tight'>
        <span>
          {city.name} — {city.country}
        </span>
        <button
          type='button'
          className='win98-button shrink-0'
          onClick={() => void addToFavorites()}
          disabled={isFavorite || isChecking || isSaving}
          aria-pressed={isFavorite}
        >
          {favoriteButtonLabel}
        </button>
      </div>

      <div className='win98-window-body'>
        {error && (
          <p className='mb-stack-md text-body font-bold' role='alert'>
            {error}
          </p>
        )}

        <div className='grid grid-cols-1 gap-stack-md sm:grid-cols-3'>
          <StatBubble
            className={mobileCardClass}
            emoji='📅'
            label={currentWeather.date}
            value={todayDate}
            valueClassName='line-clamp-2 leading-tight'
          />

          <StatBubble
            emoji={emoji}
            className={mobileCardClass}
            label={currentWeather.weather}
            value={weatherCodeToCondition(weatherCode)}
            valueClassName='line-clamp-2 leading-tight'
          />

          <div
            className={`win98-sunken flex items-center gap-inline-tight px-card-x py-card-y ${mobileCardClass}`}
          >
            <p className='text-display-lg font-bold leading-none text-center w-full'>
              {temp}
              <span className='text-lead align-top'>°C</span>
            </p>
          </div>

          <StatBubble
            className={mobileCardClass}
            emoji='🌡️'
            label={currentWeather.feelsLike}
            value={`${apparentTemperature}°C`}
          />
          <StatBubble
            className={mobileCardClass}
            emoji='💦'
            label={currentWeather.humidity}
            value={`${humidity}%`}
          />
          <StatBubble
            className={mobileCardClass}
            emoji='💨'
            label={currentWeather.wind}
            value={`${windSpeed} km/h`}
          />
        </div>
      </div>
    </section>
  );
}
