import { ROUTES } from '@/app/config/constants';
import Link from 'next/link';
import { getLocale } from '@/app/locale/locale';

const { navigation } = getLocale();

const navLinks = [
  { href: ROUTES.HOME, label: navigation.home },
  { href: ROUTES.WEATHER, label: navigation.details },
  { href: ROUTES.FAVORITES, label: navigation.favorites },
] as const;

export function AppNav() {
  return (
    <nav className='mx-page-x mt-page-y flex flex-col gap-inline-tight rounded-card border border-border-subtle bg-surface-glass px-card-x py-card-y shadow-sm backdrop-blur-sm sm:mx-page-x-wide sm:flex-row sm:flex-wrap sm:items-center'>
      <span className='text-lg font-bold text-secondary sm:mr-inline-tight'>
        {navigation.navTitle}
      </span>

      <div className='flex w-full flex-col gap-inline-tight sm:w-auto sm:flex-row sm:flex-wrap'>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className='rounded-pill bg-surface-muted px-control-x py-control-y text-center text-sm font-semibold text-secondary transition hover:bg-accent-subtle hover:text-foreground sm:text-left'
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
