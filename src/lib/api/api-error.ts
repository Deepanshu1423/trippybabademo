export type ApiErrorCode = 'configuration' | 'http' | 'network' | 'timeout' | 'cancelled' | 'invalid-response';
export class ApiError extends Error {
  constructor(message: string, public readonly code: ApiErrorCode, public readonly status?: number, options?: ErrorOptions) {
    super(message, options);
    this.name = 'ApiError';
  }
}
