import { ERROR_REASONS } from '@/api/api.types';
import { FETCH_TIMEOUT_MS } from '@/config/constants';

export type FetchResult =
  | { ok: true; response: Response }
  | { ok: false; reason: ERROR_REASONS };

export async function fetchWithTimeout(
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs = FETCH_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function safeFetch(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<FetchResult> {
  try {
    const response = await fetchWithTimeout(input, init);
    return { ok: true, response };
  } catch {
    return { ok: false, reason: ERROR_REASONS.NETWORK_ERROR };
  }
}
