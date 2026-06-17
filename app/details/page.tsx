'use client';

import { DetailsEmptyState } from '@/components/details/DetailsEmptyState';
import { DetailsStats } from '@/components/details/DetailsStats';
import { DetailsSummary } from '@/components/details/DetailsSummary';
import { Recommendations } from '@/components/details/Recommendations';
import { ForecastCard } from '@/components/home/ForecastCard';
import { PageContainer } from '@/components/PageContainer';
import { getWeatherByCityNameAction } from '@/api/actions';
import { WeatherMappedData } from '@/api/api.types';
import { startTransition, useEffect, useState } from 'react';

export default function DetailsPage() {
  const [weather, setWeather] = useState<WeatherMappedData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    startTransition(async () => {
      const weatherData = await getWeatherByCityNameAction('Kyiv');
      if (!weatherData.ok) {
        setError(weatherData.reason ?? null);
        return;
      }

      setWeather(weatherData.data);
    });
  }, []);

  if (!weather) {
    return (
      <PageContainer>
        <DetailsEmptyState />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <DetailsSummary weather={weather} />
      <DetailsStats weather={weather} />
      <Recommendations weather={weather} />
      <ForecastCard weather={weather} />
    </PageContainer>
  );
}
