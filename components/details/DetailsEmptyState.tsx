import { ROUTES } from '@/config/constants';
import { getLocale } from '@/locale/locale';
import Link from 'next/link';

export function DetailsEmptyState() {
  const { details } = getLocale();

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{details.title}</div>
      <div className='win98-window-body'>
        <p className='win98-sunken px-card-x py-card-y text-body font-bold'>
          {details.empty}
        </p>
        <Link
          href={ROUTES.HOME}
          className='win98-button mt-stack-md inline-block text-center'
        >
          {details.goHome}
        </Link>
      </div>
    </section>
  );
}
