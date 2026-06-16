import { ROUTES } from '@/app/config/constants';

export function isActiveNavLink(pathname: string, href: string) {
  if (href === ROUTES.HOME) {
    return pathname === ROUTES.HOME;
  }

  return pathname.startsWith(href);
}

export function weatherConditionToKey(condition: string): string {
  const words = condition
    .trim()
    .toLowerCase()
    .split(/[\s_-]+/)
    .filter(Boolean);

  if (!words.length) {
    return '';
  }

  return words
    .map((word, index) =>
      index === 0 ? word : `${word.charAt(0).toUpperCase()}${word.slice(1)}`
    )
    .join('');
}

export function getConditionEmoji(condition: string): string {
  const conditionEmoji: Record<string, string> = {
    sunny: '☀️',
    mostlySunny: '🌞',
    clear: '🌤️',
    partlyCloudy: '⛅',
    cloudy: '☁️',
    overcast: '🌥️',
    humid: '💧',
    lightRain: '🌧️',
    thunderstorms: '⛈️',
  };

  return conditionEmoji[weatherConditionToKey(condition)] ?? '🌈';
}
