import test from 'node:test';
import assert from 'node:assert/strict';
import { HttpClient } from '../src/lib/api/http-client';
import { ApiError } from '../src/lib/api/api-error';
import { readApiConfig } from '../src/lib/api/api-config';

test('an unconfigured checkout uses the offline demo', () => {
  assert.equal(readApiConfig({}).useMockData, true);
  assert.equal(readApiConfig({ useMockData: 'false' }).useMockData, true);
  assert.equal(readApiConfig({ baseUrl: 'https://api.example.test/v1/', useMockData: 'false' }).useMockData, false);
  assert.equal(readApiConfig({ timeout: 'broken' }).timeoutMs, 10000);
});

test('HTTP requests preserve the API prefix, encode filters and serialize typed bodies', async () => {
  const requests: { url: string; init?: RequestInit }[] = [];
  const client = new HttpClient('https://api.example.test/v1', 100, async (input, init) => {
    requests.push({ url: String(input), init });
    return new Response(JSON.stringify({ data: { id: 'enquiry-test' } }), { status: 201 });
  });
  const result = await client.post<{ data: { id: string } }>('/enquiries', { travellers: 2 }, { query: { destination: 'Bali & Gili', omitted: undefined } });
  assert.equal(result.data.id, 'enquiry-test');
  assert.equal(requests[0].url, 'https://api.example.test/v1/enquiries?destination=Bali+%26+Gili');
  assert.equal(requests[0].init?.body, '{"travellers":2}');
  assert.equal(new Headers(requests[0].init?.headers).get('Content-Type'), 'application/json');
});

test('HTTP failures, invalid JSON, network errors and empty responses are handled', async () => {
  const cases: [() => Promise<Response>, string][] = [
    [async () => new Response('gateway unavailable', { status: 503 }), 'http'],
    [async () => new Response('not JSON', { status: 200 }), 'invalid-response'],
    [async () => { throw new TypeError('offline'); }, 'network'],
  ];
  for (const [transport, code] of cases) {
    await assert.rejects(new HttpClient('https://api.example.test', 100, transport).get('packages'), (error: unknown) => error instanceof ApiError && error.code === code);
  }
  assert.equal(await new HttpClient('https://api.example.test', 100, async () => new Response(null, { status: 204 })).delete('enquiries/test'), undefined);
});

test('cancellation and request timeout remain distinguishable', async () => {
  const transport: typeof fetch = async (_input, init) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
  });
  const client = new HttpClient('https://api.example.test', 20, transport);
  await assert.rejects(client.get('packages'), (error: unknown) => error instanceof ApiError && error.code === 'timeout');
  const controller = new AbortController();
  const request = client.get('packages', { signal: controller.signal });
  controller.abort();
  await assert.rejects(request, (error: unknown) => error instanceof ApiError && error.code === 'cancelled');
});

test('invalid configuration is a structured error before any network call', async () => {
  let called = false;
  const client = new HttpClient('https:// invalid', 100, async () => { called = true; return new Response(); });
  await assert.rejects(client.get('packages'), (error: unknown) => error instanceof ApiError && error.code === 'configuration');
  assert.equal(called, false);
});
