'use client';

import { TrashCanIcon } from '@/components/icons/TrashCanIcon';
import { getLocale } from '@/locale/locale';

type FavoriteCityItemProps = {
  cityName: string;
  onRemove: () => void;
  onView: () => void;
  isRemoving?: boolean;
  isViewLoading?: boolean;
};

export function FavoriteCityItem({
  cityName,
  onRemove,
  onView,
  isRemoving = false,
  isViewLoading = false,
}: FavoriteCityItemProps) {
  const { favorites } = getLocale();

  return (
    <li className='win98-sunken flex flex-col gap-stack-md px-card-x py-card-y sm:flex-row sm:items-center sm:justify-between'>
      <p className='min-w-0 font-bold text-lead'>{cityName}</p>

      <div className='flex shrink-0 flex-col gap-inline-tight sm:flex-row'>
        <button
          type='button'
          className='win98-button text-center'
          onClick={onView}
          disabled={isViewLoading || isRemoving}
        >
          {favorites.viewDetails}
        </button>
        <button
          type='button'
          className='win98-button inline-flex items-center justify-center gap-inline-tight'
          onClick={onRemove}
          disabled={isRemoving || isViewLoading}
          aria-label={`${favorites.remove} ${cityName}`}
        >
          <span>{favorites.remove}</span>
          <TrashCanIcon />
        </button>
      </div>
    </li>
  );
}
