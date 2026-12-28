import { z } from 'zod';

export const inquirySchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(254),
  phone: z
    .string()
    .trim()
    .min(6, 'Please enter a valid phone number')
    .max(30)
    .optional()
    .or(z.literal('')),
  interested_program: z.string().trim().min(1, 'Please choose a program').max(120),
  preferred_language: z.enum(['en', 'ar']),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

export const applicationSchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(254),
  phone: z.string().trim().min(6, 'Please enter a valid phone number').max(30),
  program_slug: z.string().trim().min(1, 'Please choose a program').max(120),
  preferred_language: z.enum(['en', 'ar']),
  notes: z.string().trim().max(2000).optional().or(z.literal('')),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;
