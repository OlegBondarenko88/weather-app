import { ROUTES } from '@/config/constants';
import { getLocale } from '@/locale/locale';
import Link from 'next/link';

export function FavoritesEmptyState() {
  const { favorites } = getLocale();

  return (
    <>
      <p className='win98-sunken px-card-x py-card-y text-body font-bold'>
        {favorites.empty}
      </p>
      <Link
        href={ROUTES.HOME}
        className='win98-button mt-stack-md inline-block text-center'
      >
        {favorites.goHome}
      </Link>
    </>
  );
}
