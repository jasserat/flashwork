import { z } from "zod";

export const ZCreateCode = z.object({
     code: z.string().min(3).max(3),
     email: z.string().email(),
     expiration_date: z.date(),
});
export type TCreateCode = z.infer<typeof ZCreateCode>;
