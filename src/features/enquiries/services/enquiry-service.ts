import { apiConfig } from '@/lib/api/api-config';
import { enquirySchema } from '../schemas/enquiry-schema';
import { welcomeSchema } from '../schemas/welcome-schema';
import type { Enquiry, TripInterest } from '../types';
async function repository() {
  return apiConfig.useMockData ? (await import('../repositories/mock-enquiry-repository')).mockEnquiryRepository : (await import('../repositories/api-enquiry-repository')).apiEnquiryRepository;
}
export async function submitEnquiry(payload: Enquiry, signal?: AbortSignal) { return (await repository()).submitEnquiry(enquirySchema.parse(payload), signal); }
export async function submitTripInterest(payload: TripInterest, signal?: AbortSignal) { return (await repository()).submitTripInterest(welcomeSchema.parse(payload), signal); }
