import { z } from 'zod';

export const candidateSchema = z.object({
  firstName: z.string().trim().min(2).max(100),
  lastName: z.string().trim().min(2).max(100),
  email: z.string().email().max(150),
  phone: z.string().min(10).max(20),
  experience: z.number().min(0).max(99.9),
  currentCompany: z.string().max(150).optional().nullable(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SHORTLISTED', 'REJECTED']).default('ACTIVE'),
  skillIds: z.array(z.number().int().positive()).min(1)
});
export type CandidateInput = z.infer<typeof candidateSchema>;
