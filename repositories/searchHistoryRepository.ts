import type { SearchHistory } from '@/prisma/generated/prisma/client';

import { prisma } from '@/prisma/prisma';

const SEARCH_HISTORY_LIMIT = 10;

export async function listSearchHistory(
  userId: string
): Promise<SearchHistory[]> {
  return prisma.searchHistory.findMany({
    where: { user_id: userId },
    orderBy: { timestamp: 'desc' },
    take: SEARCH_HISTORY_LIMIT,
  });
}

export async function addSearchHistory(
  userId: string,
  searchTerm: string
): Promise<SearchHistory> {
  const normalizedSearchTerm = searchTerm.trim();

  if (!normalizedSearchTerm) {
    throw new Error('INVALID_SEARCH_TERM');
  }

  return prisma.searchHistory.upsert({
    where: {
      user_id_search_term: {
        user_id: userId,
        search_term: normalizedSearchTerm,
      },
    },
    update: {
      timestamp: new Date(),
    },
    create: {
      user_id: userId,
      search_term: normalizedSearchTerm,
    },
  });
}

export async function removeSearchHistory(
  userId: string,
  id: string
): Promise<boolean> {
  const result = await prisma.searchHistory.deleteMany({
    where: {
      id,
      user_id: userId,
    },
  });

  return result.count > 0;
}
