import { PageContainer } from '@/components/PageContainer';
import { DetailsSummary } from '@/components/details/DetailsSummary';
import { getDefaultMockWeather } from '@/mocks/mocks';

export default function DetailsPage() {
  const weather = getDefaultMockWeather();

  return (
    <PageContainer>
      <DetailsSummary weather={weather} />
      {/* <WeatherDetailsStats weather={weather} /> */}
      {/* <WeatherRecommendations weather={weather} /> */}
      {/* <ForecastCard weather={weather} /> */}
    </PageContainer>
  );
}
