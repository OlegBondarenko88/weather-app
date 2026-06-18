import { addSearchHistory } from '@/api/client';

export async function ensureSearchHistory(cityName: string): Promise<void> {
  const normalizedCityName = cityName.trim();

  if (!normalizedCityName) {
    return;
  }

  await addSearchHistory(normalizedCityName);
}
