import { DEFAULT_LOCALE } from '../config/constants';
import { en } from './en_US';

const locales = {
  en,
} as const;

export function getLocale(locale: string = DEFAULT_LOCALE) {
  return locales[locale as keyof typeof locales];
}
