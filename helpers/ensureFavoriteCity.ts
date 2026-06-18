import { addFavoriteCity } from '@/api/client';

export async function ensureFavoriteCity(cityName: string): Promise<void> {
  const normalizedCityName = cityName.trim();

  if (!normalizedCityName) {
    return;
  }

  await addFavoriteCity(normalizedCityName);
}
