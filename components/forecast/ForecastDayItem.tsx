import type { ForecastDay } from '@/api/api.types';
import {
  formatForecastDate,
  getConditionEmoji,
  weatherCodeToConditionKey,
} from '@/helpers/helpers';
import { getLocale } from '@/locale/locale';

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

type ForecastDayItemProps = {
  day: ForecastDay;
};

export function ForecastDayItem({ day }: ForecastDayItemProps) {
  const { weatherConditions } = getLocale();
  const emoji = getConditionEmoji(day.weatherCode);
  const weatherConditionLabel =
    weatherConditions[
      weatherCodeToConditionKey(
        day.weatherCode
      ) as keyof typeof weatherConditions
    ];

  return (
    <li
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
        <span className='text-caption font-bold'>/ {day.tempMin}°</span>
      </p>
    </li>
  );
}
