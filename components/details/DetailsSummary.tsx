'use client';

import { getLocale } from '@/locale/locale';
import { getConditionEmoji, weatherCodeToCondition } from '@/helpers/helpers';
import { StatBubble } from '@/components/home/StatBubble';
import { useWeatherStore } from '@/store/useWeatherStore';

export function DetailsSummary() {
  const weather = useWeatherStore((state) => state.weather);
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const { details, currentWeather } = getLocale();

  if (!weather || !selectedCity) {
    return null;
  }

  const { temp, weatherCode } = weather;
  const emoji = getConditionEmoji(weatherCode);
  const weatherConditionLabel = weatherCodeToCondition(weatherCode);

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>
        {details.title} — {selectedCity.name}
      </div>

      <div className='win98-window-body'>
        <div className='flex items-stretch justify-between gap-inline-tight'>
          <StatBubble
            className='min-w-0 flex-1'
            emoji={emoji}
            label={currentWeather.weather}
            value={weatherConditionLabel}
            valueClassName='line-clamp-2 leading-tight'
          />

          <div className='win98-sunken flex shrink-0 items-center px-card-x py-card-y'>
            <p className='text-display-lg w-full text-center font-bold leading-none'>
              {temp}
              <span className='text-lead align-top'>°C</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
