export function readApiConfig(environment: { baseUrl?: string; useMockData?: string; timeout?: string }) {
  const baseUrl = environment.baseUrl?.trim().replace(/\/+$/, '') || '';
  const timeout = Number(environment.timeout);
  return { baseUrl, useMockData: environment.useMockData !== 'false' || !baseUrl, timeoutMs: Number.isFinite(timeout) && timeout > 0 ? timeout : 10000 };
}
export const apiConfig = readApiConfig({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL, useMockData: process.env.NEXT_PUBLIC_USE_MOCK_DATA, timeout: process.env.NEXT_PUBLIC_API_TIMEOUT_MS });
