'use client';

import { getLocale } from '@/locale/locale';
import { useWeatherStore } from '@/store/useWeatherStore';
import { ForecastDayItem } from './ForecastDayItem';

export function ForecastCard() {
  const weather = useWeatherStore((state) => state.weather);
  const isLoading = useWeatherStore((state) => state.isLoading);
  const weatherError = useWeatherStore((state) => state.weatherError);

  if (!weather || !weather.forecast || isLoading || weatherError) {
    return null;
  }

  const { forecast } = weather;
  const { forecast: forecastLabels } = getLocale();

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{forecastLabels.title}</div>

      <div className='win98-window-body'>
        <ul className='grid grid-cols-1 gap-stack-md sm:grid-cols-3'>
          {forecast.map((day) => (
            <ForecastDayItem key={day.date} day={day} />
          ))}
        </ul>
      </div>
    </section>
  );
}
