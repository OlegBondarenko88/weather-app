import { CitySearchForm } from '@/components/home/city-search-form';
import { HomeHeader } from '@/components/home/home-header';
import { PageContainer } from '@/components/PageContainer';

export default function HomePage() {
  return (
    <PageContainer>
      <HomeHeader />
      <CitySearchForm />

      {/* {error ? <WeatherErrorAlert message={error} /> : null} */}

      {/* <CurrentWeatherCard weather={weather} /> */}
      {/* <ForecastCard weather={weather} /> */}
    </PageContainer>
  );
}
