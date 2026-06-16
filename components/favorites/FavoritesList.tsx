'use client';

import { getLocale } from '@/locale/locale';
import { getMockFavoriteWeather } from '@/mocks/favorites';
import { useState } from 'react';
import { FavoriteCityItem } from './FavoriteCityItem';
import { FavoritesEmptyState } from './FavoritesEmptyState';

export function FavoritesList() {
  const { favorites: favoritesLocale } = getLocale();
  const [favorites, setFavorites] = useState(getMockFavoriteWeather);

  function handleRemove(city: string) {
    setFavorites((current) =>
      current.filter((weather) => weather.city !== city)
    );
  }

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{favoritesLocale.title}</div>

      <div className='win98-window-body'>
        <p className='mb-stack-md text-lead'>{favoritesLocale.subtitle}</p>

        {!favorites.length ? (
          <FavoritesEmptyState />
        ) : (
          <ul className='flex flex-col gap-stack-md'>
            {favorites.map((weather) => (
              <FavoriteCityItem
                key={weather.city}
                weather={weather}
                onRemove={handleRemove}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
