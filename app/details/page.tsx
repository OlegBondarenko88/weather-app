'use client';

import { DetailsEmptyState } from '@/components/details/DetailsEmptyState';
import { DetailsStats } from '@/components/details/DetailsStats';
import { DetailsSummary } from '@/components/details/DetailsSummary';
import { Recommendations } from '@/components/details/Recommendations';
import { ForecastCard } from '@/components/home/ForecastCard';
import { WeatherStatus } from '@/components/home/WeatherStatus';
import { PageContainer } from '@/components/PageContainer';
import { useWeatherStore } from '@/store/useWeatherStore';

export default function DetailsPage() {
  const weather = useWeatherStore((state) => state.weather);
  const isLoading = useWeatherStore((state) => state.isLoading);
  const weatherError = useWeatherStore((state) => state.weatherError);

  if (isLoading || weatherError) {
    return (
      <PageContainer>
        <WeatherStatus />
      </PageContainer>
    );
  }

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
      <ForecastCard />
    </PageContainer>
  );
}
