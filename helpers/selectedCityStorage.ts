import type { CityResult } from '@/api/api.types';
import { STORAGE_KEYS } from '@/config/constants';

function isValidCityResult(value: unknown): value is CityResult {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const city = value as CityResult;

  return (
    typeof city.id === 'number' &&
    typeof city.name === 'string' &&
    typeof city.latitude === 'number' &&
    typeof city.longitude === 'number' &&
    typeof city.timezone === 'string'
  );
}

export function saveSelectedCity(city: CityResult): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SELECTED_CITY, JSON.stringify(city));
  } catch {}
}

export function loadSelectedCity(): CityResult | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SELECTED_CITY);

    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);

    if (!isValidCityResult(parsed)) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}
