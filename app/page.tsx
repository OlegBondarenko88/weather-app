import { CitySearchForm } from '@/components/home/CitySearchForm';
import { CurrentWeatherCard } from '@/components/home/CurrentWeatherCard';
import { ForecastCard } from '@/components/home/ForecastCard';
import { HomeHeader } from '@/components/home/HomeHeader';
import { WeatherStatus } from '@/components/home/WeatherStatus';
import { PageContainer } from '@/components/PageContainer';

export default function HomePage() {
  return (
    <PageContainer>
      <HomeHeader />
      <CitySearchForm />
      <WeatherStatus />
      <CurrentWeatherCard />
      {/* {showForecast && <ForecastCard weather={weather} />} */}
    </PageContainer>
  );
}
