'use client';

import { getLocale } from '@/locale/locale';
import { getWeatherRecommendationKeys } from '@/helpers/helpers';
import { useWeatherStore } from '@/store/useWeatherStore';

export function Recommendations() {
  const weather = useWeatherStore((state) => state.weather);
  const { recommendations } = getLocale();

  if (!weather) {
    return null;
  }

  const recommendationKeys = getWeatherRecommendationKeys(weather);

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
