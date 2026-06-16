import { getLocale } from '@/app/locale/locale';

export function CitySearchForm() {
  const { citySearchForm } = getLocale();

  return (
    <form className='rounded-panel border border-border-subtle bg-surface-elevated p-card-x shadow-sm backdrop-blur-sm sm:p-panel-wide'>
      <label
        htmlFor='city-search'
        className='mb-stack-md block text-caption font-semibold uppercase tracking-wide text-muted'
      >
        {citySearchForm.label}
      </label>
      <div className='flex flex-col gap-stack-md sm:flex-row'>
        <input
          id='city-search'
          type='search'
          placeholder={citySearchForm.placeholder}
          className='flex-1 rounded-card border border-border-default bg-surface-input px-card-x py-card-y text-body font-medium text-foreground outline-none placeholder:text-placeholder focus:border-border-focus focus:bg-surface-focus'
        />
        <button
          type='submit'
          className='rounded-card bg-primary px-page-x-wide py-card-y text-body font-semibold text-on-primary transition hover:bg-primary-hover'
        >
          {citySearchForm.button}
        </button>
      </div>
    </form>
  );
}
