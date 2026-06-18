import { NextResponse } from 'next/server';

import { getCachedCurrentWeatherByLocation } from '@/api/api';
import { ERROR_REASONS } from '@/api/api.types';
import { mapWeatherToClientData } from '@/api/weatherMapper';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const latitude = Number(searchParams.get('latitude'));
  const longitude = Number(searchParams.get('longitude'));
  const timeZone = searchParams.get('timezone');

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    !timeZone?.trim()
  ) {
    return NextResponse.json(
      { ok: false, data: null, reason: ERROR_REASONS.NOT_FOUND },
      { status: 400 }
    );
  }

  const weatherResponse = await getCachedCurrentWeatherByLocation(
    latitude,
    longitude,
    timeZone
  );

  return NextResponse.json(mapWeatherToClientData(weatherResponse));
}
