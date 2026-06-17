import { getConditionEmoji, weatherCodeToCondition } from '@/helpers/helpers';
import type { WeatherMappedData } from '@/api/api.types';
import { StatBubble } from './StatBubble';
import { getLocale } from '@/locale/locale';

type CurrentWeatherCardProps = {
  weather: WeatherMappedData;
};

const mobileCardClass =
  'w-full max-sm:min-h-[4.75rem] max-sm:justify-center sm:h-full';

export function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  const { city, temp, weatherCode, apparentTemperature, humidity, windSpeed } =
    weather;
  const emoji = getConditionEmoji(weatherCode);
  const { currentWeather } = getLocale();

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>{city}</div>

      <div className='win98-window-body'>
        <div className='grid grid-cols-1 gap-stack-md sm:grid-cols-3'>
          <StatBubble
            className={`sm:col-span-2 ${mobileCardClass}`}
            emoji={emoji}
            label={currentWeather.weather}
            value={weatherCodeToCondition(weatherCode)}
            valueClassName='line-clamp-2 leading-tight'
          />

          <div
            className={`win98-sunken flex items-center gap-inline-tight px-card-x py-card-y ${mobileCardClass}`}
          >
            <p className='text-display-lg font-bold leading-none text-center w-full'>
              {temp}
              <span className='text-lead align-top'>°C</span>
            </p>
          </div>

          <StatBubble
            className={mobileCardClass}
            emoji='🌡️'
            label={currentWeather.feelsLike}
            value={`${apparentTemperature}°C`}
          />
          <StatBubble
            className={mobileCardClass}
            emoji='💦'
            label={currentWeather.humidity}
            value={`${humidity}%`}
          />
          <StatBubble
            className={mobileCardClass}
            emoji='💨'
            label={currentWeather.wind}
            value={`${windSpeed} km/h`}
          />
        </div>
      </div>
    </section>
  );
}
