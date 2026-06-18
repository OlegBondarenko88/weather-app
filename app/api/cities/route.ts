import { NextResponse } from 'next/server';

import { getCitiesByName, getCityByCoordinates } from '@/api/api';
import { ERROR_REASONS } from '@/api/api.types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name');

  if (name !== null) {
    const normalizedCityName = name.trim().toLowerCase();

    if (!normalizedCityName) {
      return NextResponse.json(
        { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND },
        { status: 400 }
      );
    }

    return NextResponse.json(await getCitiesByName(normalizedCityName));
  }

  const latitude = Number(searchParams.get('latitude'));
  const longitude = Number(searchParams.get('longitude'));

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return NextResponse.json(
      { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND },
      { status: 400 }
    );
  }

  const cityResponse = await getCityByCoordinates(latitude, longitude);

  if (!cityResponse.ok) {
    return NextResponse.json(cityResponse);
  }

  const city = cityResponse.data?.[0] ?? null;

  if (!city) {
    return NextResponse.json({
      ok: false,
      data: null,
      reason: ERROR_REASONS.NOT_FOUND,
    });
  }

  return NextResponse.json({ ok: true, data: city });
}
