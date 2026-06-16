import { getLocale } from '@/locale/locale';
import { getConditionEmoji, weatherConditionToKey } from '@/helpers/helpers';
import type { WeatherData } from '@/types/weatherTypes';
import { StatBubble } from '@/components/home/StatBubble';

type DetailsSummaryProps = {
  weather: WeatherData;
};

export function DetailsSummary({ weather }: DetailsSummaryProps) {
  const { city, country, current } = weather;
  const emoji = getConditionEmoji(current.condition);
  const { details, currentWeather, weatherConditions } = getLocale();

  const weatherConditionLabel =
    weatherConditions[
      weatherConditionToKey(current.condition) as keyof typeof weatherConditions
    ];

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>
        {details.title} — {city}, {country}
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
              {current.temp}
              <span className='text-lead align-top'>°C</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
