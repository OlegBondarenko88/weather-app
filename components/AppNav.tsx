'use client';

import { ROUTES } from '@/config/constants';
import { WeatherAppIcon } from '@/components/icons/WeatherAppIcon';
import { isActiveNavLink } from '@/helpers/helpers';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getLocale } from '@/locale/locale';
import { useFetchWeather } from '@/hooks/useFetchWeather';
import { useRestoreSavedCity } from '@/hooks/useRestoreSavedCity';

export function AppNav() {
  const pathname = usePathname();
  const { navigation } = getLocale();

  const navLinks = [
    { href: ROUTES.HOME, label: navigation.home },
    { href: ROUTES.DETAILS, label: navigation.details },
    { href: ROUTES.FAVORITES, label: navigation.favorites },
  ] as const;

  useRestoreSavedCity();
  useFetchWeather();

  return (
    <nav className='win98-window mx-page-x mt-page-y px-card-x py-card-y sm:mx-page-x-wide'>
      <div className='flex flex-col gap-inline-tight sm:flex-row sm:flex-wrap sm:items-center'>
        <div className='flex items-center gap-stack-md sm:mr-inline-tight'>
          <WeatherAppIcon />
          <span className='inline-flex items-baseline gap-0.5 text-body font-bold'>
            <span>{navigation.navTitle}</span>
            <span className='win98-title-year'>{navigation.navTitleYear}</span>
          </span>
        </div>

        <div className='flex w-full flex-col gap-inline-tight sm:w-auto sm:flex-row sm:flex-wrap'>
          {navLinks.map((link) => {
            const isActive = isActiveNavLink(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`win98-link text-center sm:text-left${
                  isActive ? ' win98-link-active' : ''
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
