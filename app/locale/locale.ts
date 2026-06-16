import { DEFAULT_LOCALE } from '../config/constants';
import { en_US } from './en_US';

const locales = {
  en_US,
} as const;

export function getLocale(locale: string = DEFAULT_LOCALE) {
  return locales[locale as keyof typeof locales];
}
