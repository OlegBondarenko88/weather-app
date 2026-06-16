import { PageContainer } from '@/components/PageContainer';
import { DetailsSummary } from '@/components/details/DetailsSummary';
import { DetailsStats } from '@/components/details/DetailsStats';
import { getDefaultMockWeather } from '@/mocks/mocks';

export default function DetailsPage() {
  const weather = getDefaultMockWeather();

  return (
    <PageContainer>
      <DetailsSummary weather={weather} />
      <DetailsStats weather={weather} />
      {/* <WeatherRecommendations weather={weather} /> */}
      {/* <ForecastCard weather={weather} /> */}
    </PageContainer>
  );
}
