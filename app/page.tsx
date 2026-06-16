import { CitySearchForm } from '@/components/home/CitySearchForm';
import { HomeHeader } from '@/components/home/HomeHeader';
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
