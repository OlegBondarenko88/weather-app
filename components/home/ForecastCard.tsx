'use client';

import { getLocale } from '@/locale/locale';
import {
  formatForecastDate,
  getConditionEmoji,
  weatherCodeToConditionKey,
} from '@/helpers/helpers';
import { useWeatherStore } from '@/store/useWeatherStore';

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

export function ForecastCard() {
  const weather = useWeatherStore((state) => state.weather);
  const isLoading = useWeatherStore((state) => state.isLoading);

  if (!weather || !weather.forecast || isLoading) {
    return null;
  }

  const { forecast } = weather;
  const { forecast: forecastLabels, weatherConditions } = getLocale();

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{forecastLabels.title}</div>

      <div className='win98-window-body'>
        <ul className='grid grid-cols-1 gap-stack-md sm:grid-cols-3'>
          {forecast.map((day) => {
            const emoji = getConditionEmoji(day.weatherCode);

            const weatherConditionLabel =
              weatherConditions[
                weatherCodeToConditionKey(
                  day.weatherCode
                ) as keyof typeof weatherConditions
              ];

            return (
              <li
                key={day.date}
                className={`win98-sunken flex flex-col items-center justify-center px-card-x py-card-y text-center ${mobileCardClass}`}
              >
                <p className='text-caption font-bold uppercase'>
                  {formatForecastDate(day.date)}
                </p>
                <p className='mt-inline-tight text-lead' aria-hidden='true'>
                  {emoji}
                </p>
                <p className='mt-inline-tight line-clamp-2 text-body font-bold leading-tight'>
                  {weatherConditionLabel}
                </p>
                <p className='mt-inline-tight font-bold text-lead'>
                  {day.tempMax}°{' '}
                  <span className='text-caption font-bold'>
                    / {day.tempMin}°
                  </span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
