import { z } from 'zod';
import { httpClient } from '@/lib/api/http-client';
import { parseResponse } from '@/lib/api/parse-response';
import type { EnquiryRepository } from './enquiry-repository';
const responseSchema = z.object({ data: z.object({ id: z.string() }) });
export const apiEnquiryRepository: EnquiryRepository = {
  async submitEnquiry(payload, signal) {
    const { fullName, travellers, date, ...fields } = payload;
    const response = await httpClient.post<unknown>('enquiries', { ...fields, full_name: fullName, travel_date: date, travellers: Number(travellers) }, { signal });
    return { mode: 'submitted', id: parseResponse(responseSchema, response).data.id };
  },
  async submitTripInterest(payload, signal) {
    const { fullName, countryCode, updates, ...fields } = payload;
    const response = await httpClient.post<unknown>('enquiries/interests', { ...fields, full_name: fullName, country_code: countryCode, marketing_consent: updates }, { signal });
    return { mode: 'submitted', id: parseResponse(responseSchema, response).data.id };
  },
};
