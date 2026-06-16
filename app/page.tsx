import { CitySearchForm } from '@/components/home/CitySearchForm';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ErrorAlert } from '@/components/home/ErrorAlert';
import { PageContainer } from '@/components/PageContainer';
import { CurrentWeatherCard } from '@/components/home/CurrentWeatherCard';
import { getDefaultMockWeather } from '@/mocks/mocks';
import { ForecastCard } from '@/components/home/ForecastCard';

export default function HomePage() {
  const error = true;

  const errorMessage = 'Error fetching weather data';

  const weather = getDefaultMockWeather();

  return (
    <PageContainer>
      <HomeHeader />
      <CitySearchForm />
      {error && <ErrorAlert message={errorMessage} />}
      <CurrentWeatherCard weather={weather} />
      <ForecastCard weather={weather} />
    </PageContainer>
  );
}
