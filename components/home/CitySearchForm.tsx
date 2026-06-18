'use client';

import { formatCityLabel, useSearchForm } from '@/hooks/useSearchForm';

export function CitySearchForm() {
  const {
    citySearchForm,
    searchValue,
    cities,
    citiesError,
    cityForWeather,
    isCitiesLoading,
    showDropdown,
    showCitiesLoading,
    handleChange,
    handleSelectCity,
    handleSubmit,
    handleInputFocus,
  } = useSearchForm();

  return (
    <form className='win98-window w-full' onSubmit={handleSubmit}>
      <div className='win98-title-bar'>{citySearchForm.label}</div>
      <div className='win98-window-body'>
        <div className='relative flex flex-col gap-stack-md sm:flex-row'>
          <div className='relative flex-1'>
            <input
              id='city-search'
              type='search'
              value={searchValue}
              onChange={(event) => handleChange(event.target.value)}
              onFocus={handleInputFocus}
              placeholder={citySearchForm.placeholder}
              className='win98-input w-full'
              role='combobox'
              aria-expanded={showDropdown || showCitiesLoading}
              aria-busy={isCitiesLoading}
              aria-controls='city-search-listbox'
              aria-autocomplete='list'
              aria-invalid={citiesError ? true : undefined}
              aria-describedby={
                citiesError
                  ? 'city-search-error'
                  : showCitiesLoading
                  ? 'city-search-loading'
                  : undefined
              }
            />

            {showCitiesLoading && (
              <div
                id='city-search-loading'
                role='status'
                aria-live='polite'
                className='win98-sunken absolute top-full right-0 left-0 z-10 mt-1 bg-white px-card-x py-card-y'
              >
                <p className='text-body'>{citySearchForm.searching}</p>
              </div>
            )}

            {showDropdown && !showCitiesLoading && (
              <ul
                id='city-search-listbox'
                role='listbox'
                className='win98-sunken absolute top-full right-0 left-0 z-10 mt-1 max-h-56 overflow-y-auto bg-white'
              >
                {cities.map((city) => {
                  const isSelected =
                    city.name.toLowerCase() ===
                    searchValue.trim().toLowerCase();

                  return (
                    <li key={city.id} role='option' aria-selected={isSelected}>
                      <button
                        type='button'
                        className='w-full px-card-x py-card-y text-left text-body hover:bg-(--win98-highlight) hover:text-white'
                        onClick={() => handleSelectCity(city)}
                      >
                        {formatCityLabel(city)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type='submit'
            className='win98-button'
            disabled={!cityForWeather || isCitiesLoading}
          >
            {citySearchForm.button}
          </button>
        </div>

        {citiesError && (
          <p
            id='city-search-error'
            className='mt-stack-md text-body font-bold'
            role='alert'
          >
            {citiesError}
          </p>
        )}
      </div>
    </form>
  );
}
