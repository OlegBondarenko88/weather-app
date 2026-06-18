import { NextResponse } from 'next/server';

import {
  addFavoriteCity,
  listFavoriteCities,
  removeFavoriteCity,
} from '@/repositories/favoritesRepository';
import { getOrCreateGuestUserId } from '@/helpers/guestUser';

export async function GET() {
  const userId = await getOrCreateGuestUserId();
  const favorites = await listFavoriteCities(userId);

  return NextResponse.json({ ok: true, data: favorites });
}

export async function POST(request: Request) {
  const userId = await getOrCreateGuestUserId();
  const body = (await request.json()) as { city_name?: string };
  const cityName = body.city_name?.trim();

  if (!cityName) {
    return NextResponse.json(
      { ok: false, data: null, reason: 'invalid_city_name' },
      { status: 400 }
    );
  }

  try {
    const favorite = await addFavoriteCity(userId, cityName);

    return NextResponse.json({ ok: true, data: favorite }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, data: null, reason: 'invalid_city_name' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  const userId = await getOrCreateGuestUserId();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json(
      { ok: false, data: null, reason: 'missing_id' },
      { status: 400 }
    );
  }

  const removed = await removeFavoriteCity(userId, id);

  if (!removed) {
    return NextResponse.json(
      { ok: false, data: null, reason: 'not_found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, data: null });
}
