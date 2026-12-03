import type { z } from 'zod';
import type { enquirySchema } from '../schemas/enquiry-schema';
import type { welcomeSchema } from '../schemas/welcome-schema';
export type Enquiry = z.infer<typeof enquirySchema>;
export type TripInterest = z.infer<typeof welcomeSchema>;
export type EnquirySubmission = { mode: 'demo' | 'submitted'; id?: string };
