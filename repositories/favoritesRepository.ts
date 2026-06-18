import type { FavoriteCity } from '@/prisma/generated/prisma/client';

import { prisma } from '@/prisma/prisma';

export async function listFavoriteCities(
  userId: string
): Promise<FavoriteCity[]> {
  return prisma.favoriteCity.findMany({
    where: { user_id: userId },
    orderBy: { created_at: 'desc' },
  });
}

export async function addFavoriteCity(
  userId: string,
  cityName: string
): Promise<FavoriteCity> {
  const normalizedCityName = cityName.trim();

  if (!normalizedCityName) {
    throw new Error('INVALID_CITY_NAME');
  }

  return prisma.favoriteCity.upsert({
    where: {
      user_id_city_name: {
        user_id: userId,
        city_name: normalizedCityName,
      },
    },
    update: {},
    create: {
      user_id: userId,
      city_name: normalizedCityName,
    },
  });
}

export async function removeFavoriteCity(
  userId: string,
  id: string
): Promise<boolean> {
  const result = await prisma.favoriteCity.deleteMany({
    where: {
      id,
      user_id: userId,
    },
  });

  return result.count > 0;
}
