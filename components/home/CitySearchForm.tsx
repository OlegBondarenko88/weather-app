import { getLocale } from '@/app/locale/locale';

export function CitySearchForm() {
  const { citySearchForm } = getLocale();

  return (
    <form className='win98-window w-full'>
      <div className='win98-title-bar'>{citySearchForm.label}</div>
      <div className='win98-window-body'>
        <div className='flex flex-col gap-stack-md sm:flex-row'>
          <input
            id='city-search'
            type='search'
            placeholder={citySearchForm.placeholder}
            className='win98-input flex-1'
          />
          <button type='submit' className='win98-button'>
            {citySearchForm.button}
          </button>
        </div>
      </div>
    </form>
  );
}
