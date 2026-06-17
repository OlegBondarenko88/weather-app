'use client';

import { CityLocationConfirm } from '@/components/CityLocationConfirm';
import { useBackgroundWeatherRefresh } from '@/hooks/useBackgroundWeatherRefresh';
import { useFetchWeather } from '@/hooks/useFetchWeather';

export function AppInit() {
  useFetchWeather();
  useBackgroundWeatherRefresh();

  return <CityLocationConfirm />;
}
