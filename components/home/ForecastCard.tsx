import { getLocale } from '@/locale/locale';
import { getConditionEmoji, weatherConditionToKey } from '@/helpers/helpers';
import type { WeatherData } from '@/types/weatherTypes';

type ForecastCardProps = {
  weather: WeatherData;
};

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

export function ForecastCard({ weather }: ForecastCardProps) {
  const { forecast, weatherConditions } = getLocale();

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{forecast.title}</div>

      <div className='win98-window-body'>
        <ul className='grid grid-cols-1 gap-stack-md sm:grid-cols-3'>
          {weather.forecast.map((day) => {
            const emoji = getConditionEmoji(day.condition);

            const weatherConditionLabel =
              weatherConditions[
                weatherConditionToKey(
                  day.condition
                ) as keyof typeof weatherConditions
              ];

            return (
              <li
                key={day.date}
                className={`win98-sunken flex flex-col items-center justify-center px-card-x py-card-y text-center ${mobileCardClass}`}
              >
                <p className='text-caption font-bold uppercase'>
                  {day.dayLabel}
                </p>
                <p className='mt-inline-tight text-lead' aria-hidden='true'>
                  {emoji}
                </p>
                <p className='mt-inline-tight line-clamp-2 text-body font-bold leading-tight'>
                  {weatherConditionLabel}
                </p>
                <p className='mt-inline-tight font-bold text-lead'>
                  {day.high}°{' '}
                  <span className='text-caption font-bold'>/ {day.low}°</span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
