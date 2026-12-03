import type { ZodType } from 'zod';
import { ApiError } from './api-error';
export function parseResponse<T>(schema: ZodType<T>, payload: unknown): T {
  const result = schema.safeParse(payload);
  if (!result.success) throw new ApiError('The travel service returned an unexpected response.', 'invalid-response', undefined, { cause: result.error });
  return result.data;
}
