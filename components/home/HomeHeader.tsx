import { CyclingWeatherIcon } from '@/components/icons/CyclingWeatherIcon';
import { getLocale } from '@/app/locale/locale';

export function HomeHeader() {
  const { home } = getLocale();

  return (
    <header className='win98-window w-full'>
      <div className='win98-title-bar'>
        <span>{home.title}</span>
        <span className='win98-title-year'>{home.titleYear}</span>
      </div>
      <div className='win98-window-body text-center sm:text-left'>
        <p className='text-lead'>
          {home.subtitle}
          <CyclingWeatherIcon className='ml-inline-tight' />
        </p>
      </div>
    </header>
  );
}
