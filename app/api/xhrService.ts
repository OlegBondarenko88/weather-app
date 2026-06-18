import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import { ERROR_REASONS } from '@/api/api.types';
import { FETCH_TIMEOUT_MS } from '@/config/constants';

export const apiClient: AxiosInstance = axios.create({
  timeout: FETCH_TIMEOUT_MS,
});

export type FetchResult =
  | { ok: true; response: AxiosResponse }
  | { ok: false; reason: ERROR_REASONS };

export async function getApiResponse<T>(
  request: () => Promise<{ data: T }>
): Promise<T> {
  try {
    const { data } = await request();
    return data;
  } catch {
    return {
      ok: false,
      data: null,
      reason: ERROR_REASONS.NETWORK_ERROR,
    } as unknown as T;
  }
}

export async function safeFetch(
  url: string | URL,
  config?: AxiosRequestConfig
): Promise<FetchResult> {
  try {
    const response = await apiClient.get(url.toString(), {
      ...config,
      validateStatus: () => true,
    });

    return { ok: true, response };
  } catch {
    return { ok: false, reason: ERROR_REASONS.NETWORK_ERROR };
  }
}
