import { getLocale } from '@/locale/locale';

type ErrorAlertProps = {
  message: string;
};

export function ErrorAlert({ message }: ErrorAlertProps) {
  const { searching } = getLocale();

  return (
    <div className='win98-window w-full' role='alert'>
      <div className='win98-title-bar'>{searching.errorTitle}</div>
      <div className='win98-window-body'>
        <p className='text-body font-bold'>{message}</p>
      </div>
    </div>
  );
}
