'use client';

import { CloseIcon } from '@/components/icons/CloseIcon';
import { formatCityLabel, useSearchForm } from '@/hooks/useSearchForm';

export function CitySearchForm() {
  const {
    citySearchForm,
    comboboxRef,
    searchValue,
    cities,
    searchHistory,
    citiesError,
    cityForWeather,
    isCitiesLoading,
    isHistoryLoading,
    removingHistoryId,
    isDropdownVisible,
    showSearchDropdown,
    showHistoryDropdown,
    showCitiesLoading,
    showHistoryLoading,
    handleChange,
    handleSelectCity,
    handleSelectHistory,
    handleRemoveHistory,
    handleSubmit,
    handleInputFocus,
  } = useSearchForm();

  return (
    <form className='win98-window w-full' onSubmit={handleSubmit}>
      <div className='win98-title-bar'>{citySearchForm.label}</div>
      <div className='win98-window-body'>
        <div className='relative flex flex-col gap-stack-md sm:flex-row'>
          <div ref={comboboxRef} className='relative flex-1'>
            <input
              id='city-search'
              type='search'
              value={searchValue}
              onChange={(event) => handleChange(event.target.value)}
              onFocus={handleInputFocus}
              placeholder={citySearchForm.placeholder}
              className='win98-input w-full'
              role='combobox'
              aria-expanded={isDropdownVisible}
              aria-busy={isCitiesLoading || isHistoryLoading}
              aria-controls='city-search-listbox'
              aria-autocomplete='list'
              aria-invalid={citiesError ? true : undefined}
              aria-describedby={
                citiesError
                  ? 'city-search-error'
                  : showCitiesLoading
                    ? 'city-search-loading'
                    : showHistoryLoading
                      ? 'city-search-history-loading'
                      : undefined
              }
            />

            {showHistoryLoading && (
              <div
                id='city-search-history-loading'
                role='status'
                aria-live='polite'
                className='win98-sunken absolute top-full right-0 left-0 z-10 mt-1 bg-white px-card-x py-card-y'
              >
                <p className='text-body'>{citySearchForm.loadingHistory}</p>
              </div>
            )}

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

            {showHistoryDropdown && !showHistoryLoading && (
              <ul
                id='city-search-listbox'
                role='listbox'
                aria-label={citySearchForm.recentSearches}
                className='win98-sunken absolute top-full right-0 left-0 z-10 mt-1 max-h-56 overflow-y-auto bg-white'
              >
                <li className='px-card-x py-card-y text-body font-bold'>
                  {citySearchForm.recentSearches}
                </li>
                {searchHistory.map((entry) => (
                  <li
                    key={entry.id}
                    role='option'
                    aria-selected={false}
                    className='group flex items-center'
                  >
                    <button
                      type='button'
                      className='min-w-0 flex-1 px-card-x py-card-y text-left text-body hover:bg-(--win98-highlight) hover:text-white disabled:opacity-60'
                      onClick={() => handleSelectHistory(entry.search_term)}
                      disabled={removingHistoryId === entry.id}
                    >
                      {entry.search_term}
                    </button>
                    <button
                      type='button'
                      className='mr-2 shrink-0 cursor-pointer p-1 text-(--win98-shadow-dark) opacity-50 transition-opacity hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-30'
                      onClick={(event) => {
                        event.stopPropagation();
                        void handleRemoveHistory(entry.id);
                      }}
                      disabled={removingHistoryId === entry.id}
                      aria-label={`${citySearchForm.removeFromHistory} ${entry.search_term}`}
                    >
                      <CloseIcon />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {showSearchDropdown && !showCitiesLoading && (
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
