import { apiConfig } from './api-config';
import { ApiError } from './api-error';
type Query = Record<string, string | number | boolean | undefined>;
export type RequestOptions = Omit<RequestInit, 'body' | 'method'> & { body?: unknown; query?: Query; timeoutMs?: number };
export class HttpClient {
  constructor(private readonly baseUrl = apiConfig.baseUrl, private readonly timeoutMs = apiConfig.timeoutMs, private readonly transport: typeof fetch = fetch) {}
  async request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
    if (!/^https?:\/\//.test(this.baseUrl) || /^(?:[a-z]+:|\/\/)/i.test(path)) throw new ApiError('Configure a valid HTTP API base URL and relative endpoint.', 'configuration');
    let url: URL;
    try { url = new URL(`${this.baseUrl}/${path.replace(/^\/+/, '')}`); }
    catch (cause) { throw new ApiError('Configure a valid HTTP API base URL.', 'configuration', undefined, { cause }); }
    const { body, query, timeoutMs, signal, headers: inputHeaders, ...init } = options;
    for (const [key, value] of Object.entries(query || {})) if (value !== undefined) url.searchParams.set(key, String(value));
    const controller = new AbortController();
    const cancel = () => controller.abort();
    if (signal?.aborted) throw new ApiError('Request cancelled.', 'cancelled');
    signal?.addEventListener('abort', cancel, { once: true });
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs ?? this.timeoutMs);
    const headers = new Headers(inputHeaders);
    headers.set('Accept', 'application/json');
    if (body !== undefined) headers.set('Content-Type', 'application/json');
    try {
      const response = await this.transport(url, { ...init, method, headers, credentials: init.credentials ?? 'same-origin', signal: controller.signal, body: body === undefined ? undefined : JSON.stringify(body) });
      const text = await response.text();
      let payload: unknown;
      if (text) {
        try { payload = JSON.parse(text); }
        catch (cause) {
          if (!response.ok) throw new ApiError(`API request failed (${response.status}).`, 'http', response.status);
          throw new ApiError('The API returned invalid JSON.', 'invalid-response', response.status, { cause });
        }
      }
      if (!response.ok) throw new ApiError(`API request failed (${response.status}).`, 'http', response.status);
      return payload as T;
    } catch (cause) {
      if (cause instanceof ApiError) throw cause;
      if (timedOut) throw new ApiError('The request timed out. Please try again.', 'timeout', undefined, { cause });
      if (controller.signal.aborted) throw new ApiError('Request cancelled.', 'cancelled', undefined, { cause });
      throw new ApiError('Unable to reach the travel service. Please try again.', 'network', undefined, { cause });
    } finally { clearTimeout(timer); signal?.removeEventListener('abort', cancel); }
  }
  get<T>(path: string, options?: RequestOptions) { return this.request<T>('GET', path, options); }
  post<T>(path: string, body: unknown, options?: RequestOptions) { return this.request<T>('POST', path, { ...options, body }); }
  put<T>(path: string, body: unknown, options?: RequestOptions) { return this.request<T>('PUT', path, { ...options, body }); }
  patch<T>(path: string, body: unknown, options?: RequestOptions) { return this.request<T>('PATCH', path, { ...options, body }); }
  delete<T>(path: string, options?: RequestOptions) { return this.request<T>('DELETE', path, options); }
}
export const httpClient = new HttpClient();
