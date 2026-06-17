'use client';

import { CityLocationConfirm } from '@/components/CityLocationConfirm';
import { useFetchWeather } from '@/hooks/useFetchWeather';

export function AppInit() {
  useFetchWeather();

  return <CityLocationConfirm />;
}
