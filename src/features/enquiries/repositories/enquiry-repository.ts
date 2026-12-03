import type { Enquiry, TripInterest, EnquirySubmission } from '../types';
export interface EnquiryRepository {
  submitEnquiry(payload: Enquiry, signal?: AbortSignal): Promise<EnquirySubmission>;
  submitTripInterest(payload: TripInterest, signal?: AbortSignal): Promise<EnquirySubmission>;
}
