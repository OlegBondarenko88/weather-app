'use client';

import { useFavorites } from '@/hooks/useFavorites';
import { getLocale } from '@/locale/locale';
import { FavoriteCityItem } from './FavoriteCityItem';
import { FavoritesEmptyState } from './FavoritesEmptyState';

export function FavoritesList() {
  const { favorites: favoritesLocale, searching } = getLocale();
  const {
    error,
    favorites,
    isLoading,
    removingId,
    viewingCityName,
    removeFavorite,
    openFavoriteCity,
  } = useFavorites();

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{favoritesLocale.title}</div>

      <div className='win98-window-body'>
        <p className='mb-stack-md text-lead'>{favoritesLocale.subtitle}</p>

        {isLoading ? (
          <p
            className='win98-sunken px-card-x py-card-y text-body font-bold'
            role='status'
          >
            {searching.loadingMessage}
          </p>
        ) : null}

        {!isLoading && error ? (
          <p className='mb-stack-md text-body font-bold' role='alert'>
            {error}
          </p>
        ) : null}

        {!isLoading && !favorites.length ? <FavoritesEmptyState /> : null}

        {!isLoading && favorites.length > 0 ? (
          <ul className='flex flex-col gap-stack-md'>
            {favorites.map((favorite) => (
              <FavoriteCityItem
                key={favorite.id}
                cityName={favorite.city_name}
                onRemove={() => void removeFavorite(favorite.id)}
                onView={() => void openFavoriteCity(favorite.city_name)}
                isRemoving={removingId === favorite.id}
                isViewLoading={viewingCityName === favorite.city_name}
              />
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
