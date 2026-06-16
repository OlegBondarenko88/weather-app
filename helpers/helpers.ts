import { ROUTES } from '@/app/config/constants';

export function isActiveNavLink(pathname: string, href: string) {
  if (href === ROUTES.HOME) {
    return pathname === ROUTES.HOME;
  }

  return pathname.startsWith(href);
}
