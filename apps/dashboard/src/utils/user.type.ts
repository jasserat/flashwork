import { z } from 'zod';

export const ZLogin = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 character long'),
});

export type TLogin = z.infer<typeof ZLogin>;
