import { PageContainer } from '@/components/PageContainer';
import { DetailsSummary } from '@/components/details/DetailsSummary';
import { DetailsStats } from '@/components/details/DetailsStats';
import { getDefaultMockWeather } from '@/mocks/mocks';
import { Recommendations } from '@/components/details/Recommendations';
import { ForecastCard } from '@/components/home/ForecastCard';

export default function DetailsPage() {
  const weather = getDefaultMockWeather();

  return (
    <PageContainer>
      <DetailsSummary weather={weather} />
      <DetailsStats weather={weather} />
      <Recommendations weather={weather} />
      <ForecastCard weather={weather} />
    </PageContainer>
  );
}
