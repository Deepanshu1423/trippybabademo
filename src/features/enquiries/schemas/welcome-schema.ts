import { z } from 'zod';
export const welcomeSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.union([z.email('Enter a valid email address.'), z.literal('')]),
  countryCode: z.string(),
  mobile: z.string().trim().regex(/^[\d\s()-]+$/, 'Enter a valid mobile number.')
    .refine(value => { const digits = value.replace(/\D/g, '').length; return digits >= 7 && digits <= 12; }, 'Enter a valid mobile number.'),
  category: z.string().min(1, 'Please select your kind of trip.'),
  destination: z.string(),
  updates: z.boolean(),
});
