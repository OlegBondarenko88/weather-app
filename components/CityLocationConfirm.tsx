'use client';

import { useCityLocationConfirm } from '@/hooks/useCityLocationConfirm';

export function CityLocationConfirm() {
  const {
    isConfirmOpen,
    isLocationUnavailable,
    locationConfirm,
    confirmMessage,
    handleConfirm,
    handleDeny,
    handleDismissUnavailable,
  } = useCityLocationConfirm();

  if (isLocationUnavailable) {
    return (
      <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
        <div
          className='win98-window w-full max-w-md'
          role='alertdialog'
          aria-modal='true'
          aria-labelledby='city-location-unavailable-title'
          aria-describedby='city-location-unavailable-message'
        >
          <div className='win98-title-bar' id='city-location-unavailable-title'>
            {locationConfirm.unavailableTitle}
          </div>

          <div className='win98-window-body'>
            <p
              id='city-location-unavailable-message'
              className='text-body font-bold'
            >
              {locationConfirm.unavailableMessage}
            </p>

            <button
              type='button'
              className='win98-button mt-stack-md w-full'
              onClick={handleDismissUnavailable}
            >
              {locationConfirm.dismiss}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isConfirmOpen || !confirmMessage) {
    return null;
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
      <div
        className='win98-window w-full max-w-md'
        role='alertdialog'
        aria-modal='true'
        aria-labelledby='city-location-confirm-title'
        aria-describedby='city-location-confirm-message'
      >
        <div className='win98-title-bar' id='city-location-confirm-title'>
          {locationConfirm.title}
        </div>

        <div className='win98-window-body'>
          <p id='city-location-confirm-message' className='text-body font-bold'>
            {confirmMessage}
          </p>

          <div className='mt-stack-md flex flex-col gap-inline-tight sm:flex-row'>
            <button
              type='button'
              className='win98-button flex-1'
              onClick={handleConfirm}
            >
              {locationConfirm.confirm}
            </button>
            <button
              type='button'
              className='win98-button flex-1'
              onClick={handleDeny}
            >
              {locationConfirm.deny}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
