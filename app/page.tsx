'use client';

import { CitySearchForm } from '@/components/home/CitySearchForm';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ErrorAlert } from '@/components/home/ErrorAlert';
import { PageContainer } from '@/components/PageContainer';
import { CurrentWeatherCard } from '@/components/home/CurrentWeatherCard';
import { ForecastCard } from '@/components/home/ForecastCard';
import { getWeatherByCityNameAction } from '@/api/actions';
import { WeatherMappedData } from '@/api/api.types';
import { startTransition, useEffect, useState } from 'react';

export default function HomePage() {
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

  return (
    <PageContainer>
      <HomeHeader />
      <CitySearchForm />
      {error && <ErrorAlert message={error} />}
      {weather && <CurrentWeatherCard weather={weather} />}
      {weather && <ForecastCard weather={weather} />}
    </PageContainer>
  );
}
