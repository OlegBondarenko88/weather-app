import { getLocale } from '@/locale/locale';
import { getWeatherRecommendationKeys } from '@/helpers/getWeatherRecommendations';
import type { WeatherData } from '@/types/weatherTypes';

type WeatherRecommendationsProps = {
  weather: WeatherData;
};

export function Recommendations({ weather }: WeatherRecommendationsProps) {
  const { recommendations } = getLocale();
  const recommendationKeys = getWeatherRecommendationKeys(weather.current);

  const tips =
    recommendationKeys.length > 0
      ? recommendationKeys.map((key) => recommendations[key])
      : [recommendations.empty];

  return (
    <section className='win98-window w-full'>
      <div className='win98-title-bar'>
        {recommendations.recommendationsTitle}
      </div>

      <div className='win98-window-body flex flex-col gap-inline-tight'>
        {tips.map((tip) => (
          <p
            key={tip}
            className='win98-sunken px-card-x py-card-y text-body font-bold'
          >
            {tip}
          </p>
        ))}
      </div>
    </section>
  );
}
