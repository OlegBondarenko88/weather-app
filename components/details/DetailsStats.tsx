'use client';

import { formatSunTimeForUser } from '@/helpers/helpers';
import { getLocale } from '@/locale/locale';
import { StatBubble } from '@/components/home/StatBubble';
import { useWeatherStore } from '@/store/useWeatherStore';

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

export function DetailsStats() {
  const weather = useWeatherStore((state) => state.weather);
  const selectedCity = useWeatherStore((state) => state.selectedCity);
  const { details } = getLocale();

  if (!weather || !selectedCity) {
    return null;
  }

  const { apparentTemperature, humidity, windSpeed, uvIndex, sunrise, sunset } =
    weather;

  const cityTimeZone = selectedCity.timezone;
  const sunriseTime = formatSunTimeForUser(sunrise, cityTimeZone);
  const sunsetTime = formatSunTimeForUser(sunset, cityTimeZone);

  const stats = [
    {
      emoji: '🌡️',
      label: details.feelsLike,
      value: `${apparentTemperature}°C`,
    },
    {
      emoji: '💦',
      label: details.humidity,
      value: `${humidity}%`,
    },
    {
      emoji: '💨',
      label: details.wind,
      value: `${windSpeed} km/h`,
    },
    {
      emoji: '☀️',
      label: details.uvIndex,
      value: `${uvIndex}`,
    },
    {
      emoji: '🌅',
      label: details.sunrise,
      value: sunriseTime,
    },
    {
      emoji: '🌇',
      label: details.sunset,
      value: sunsetTime,
    },
  ] as const;

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{details.statsTitle}</div>

      <div className='win98-window-body'>
        <div className='grid grid-cols-1 gap-stack-md sm:grid-cols-3'>
          {stats.map((stat) => (
            <StatBubble
              key={stat.label}
              className={mobileCardClass}
              emoji={stat.emoji}
              label={stat.label}
              value={stat.value}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
