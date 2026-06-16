import { DetailsEmptyState } from '@/components/details/DetailsEmptyState';
import { DetailsStats } from '@/components/details/DetailsStats';
import { DetailsSummary } from '@/components/details/DetailsSummary';
import { Recommendations } from '@/components/details/Recommendations';
import { ForecastCard } from '@/components/home/ForecastCard';
import { PageContainer } from '@/components/PageContainer';
import { getMockWeather } from '@/mocks/mocks';

export default async function DetailsPage() {
  // const { city } = await searchParams;
  // const weather = city ? getMockWeather('Kyiv') : null;
  const weather = getMockWeather('Kyiv');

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
