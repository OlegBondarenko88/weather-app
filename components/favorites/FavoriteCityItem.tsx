import { TrashCanIcon } from '@/components/icons/TrashCanIcon';
import { ROUTES } from '@/config/constants';
import { getConditionEmoji, weatherConditionToKey } from '@/helpers/helpers';
import { getLocale } from '@/locale/locale';
import type { WeatherData } from '@/types/weatherTypes';
import Link from 'next/link';

type FavoriteCityItemProps = {
  weather: WeatherData;
  onRemove: (city: string) => void;
};

export function FavoriteCityItem({ weather, onRemove }: FavoriteCityItemProps) {
  const { city, country, current } = weather;
  const emoji = getConditionEmoji(current.condition);
  const { favorites, weatherConditions } = getLocale();

  const conditionLabel =
    weatherConditions[
      weatherConditionToKey(current.condition) as keyof typeof weatherConditions
    ];

  return (
    <li className='win98-sunken flex flex-col gap-stack-md px-card-x py-card-y sm:flex-row sm:items-center sm:justify-between'>
      <div className='min-w-0'>
        <p className='font-bold text-lead'>
          {city}, {country}
        </p>
        <p className='mt-inline-tight text-body'>
          <span aria-hidden='true'>{emoji}</span> {conditionLabel} ·{' '}
          {current.temp}
          °C
        </p>
      </div>

      <div className='flex shrink-0 flex-col gap-inline-tight sm:flex-row'>
        <Link
          href={`${ROUTES.DETAILS}?city=${encodeURIComponent(city)}`}
          className='win98-button text-center'
        >
          {favorites.viewDetails}
        </Link>
        <button
          type='button'
          className='win98-button inline-flex items-center justify-center gap-inline-tight'
          onClick={() => onRemove(city)}
          aria-label={`${favorites.remove} ${city}`}
        >
          <span>{favorites.remove}</span>
          <TrashCanIcon />
        </button>
      </div>
    </li>
  );
}
