import { z } from 'zod';
export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  mobile: z.string().trim().regex(/^\+?[\d\s()-]{10,18}$/, 'Enter a valid mobile number.').refine(value => value.replace(/\D/g, '').length >= 10 && value.replace(/\D/g, '').length <= 15, 'Use 10–15 digits.'),
  email: z.email('Enter a valid email address.'),
  destination: z.string().trim().min(2, 'Choose or enter a destination.'),
  date: z.string().min(1, 'Select a preferred travel date.').refine(value => value >= new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }), 'Please choose today or a future date.'),
  travellers: z.string().regex(/^([1-9]|[1-4][0-9]|50)$/, 'Choose between 1 and 50 travellers.'),
  budget: z.string().min(1, 'Please select a budget.'),
  requirements: z.string().max(2000, 'Please keep this under 2,000 characters.'),
});
