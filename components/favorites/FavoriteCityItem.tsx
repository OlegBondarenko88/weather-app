import { TrashCanIcon } from '@/components/icons/TrashCanIcon';
import { ROUTES } from '@/config/constants';
import { getConditionEmoji, weatherCodeToCondition } from '@/helpers/helpers';
import { getLocale } from '@/locale/locale';
import type { WeatherMappedData } from '@/api/api.types';
import Link from 'next/link';

type FavoriteCityItemProps = {
  weather: WeatherMappedData;
  onRemove: (city: string) => void;
};

export function FavoriteCityItem({ weather, onRemove }: FavoriteCityItemProps) {
  const { city, temp, weatherCode } = weather;
  const emoji = getConditionEmoji(weatherCode);
  const { favorites } = getLocale();

  const conditionLabel = weatherCodeToCondition(weatherCode);

  return (
    <li className='win98-sunken flex flex-col gap-stack-md px-card-x py-card-y sm:flex-row sm:items-center sm:justify-between'>
      <div className='min-w-0'>
        <p className='font-bold text-lead'>{city}</p>
        <p className='mt-inline-tight text-body'>
          <span aria-hidden='true'>{emoji}</span> {conditionLabel} · {temp}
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
