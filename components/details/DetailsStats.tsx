import { getLocale } from '@/locale/locale';
import { StatBubble } from '@/components/home/StatBubble';
import type { WeatherData } from '@/types/weatherTypes';

type DetailsStatsProps = {
  weather: WeatherData;
};

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

export function DetailsStats({ weather }: DetailsStatsProps) {
  const { current } = weather;
  const { details } = getLocale();

  const stats = [
    {
      emoji: '🌡️',
      label: details.feelsLike,
      value: `${current.feelsLike}°C`,
    },
    {
      emoji: '💦',
      label: details.humidity,
      value: `${current.humidity}%`,
    },
    {
      emoji: '💨',
      label: details.wind,
      value: `${current.windSpeed} km/h`,
    },
    {
      emoji: '☀️',
      label: details.uvIndex,
      value: `${current.uvIndex}`,
    },
    {
      emoji: '🌅',
      label: details.sunrise,
      value: current.sunrise,
    },
    {
      emoji: '🌇',
      label: details.sunset,
      value: current.sunset,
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
