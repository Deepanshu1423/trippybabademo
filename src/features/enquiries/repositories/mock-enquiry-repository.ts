import type { EnquiryRepository } from './enquiry-repository';
// Intentionally does not send, log, persist or fabricate a booking for personal details.
export const mockEnquiryRepository: EnquiryRepository = {
  async submitEnquiry() { return { mode: 'demo' }; },
  async submitTripInterest() { return { mode: 'demo' }; },
};
