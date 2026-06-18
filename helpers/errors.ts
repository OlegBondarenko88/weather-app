import { ERROR_REASONS } from '@/api/api.types';
import { getLocale } from '@/locale/locale';

export function getErrorMessage(reason?: string | null): string {
  const { errors } = getLocale();

  switch (reason) {
    case ERROR_REASONS.NOT_FOUND:
      return errors.notFound;
    case ERROR_REASONS.NETWORK_ERROR:
      return errors.networkError;
    case ERROR_REASONS.API_ERROR:
    default:
      return errors.apiError;
  }
}
