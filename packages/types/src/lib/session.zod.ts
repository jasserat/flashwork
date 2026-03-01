import { z } from "zod";
import { ZRole } from "./enum.zod";

export const ZSession = z.object({
    role: ZRole,
    id: z.string(),
    email: z.string(),
    name: z.string(),
});
export type TSession = z.infer<typeof ZSession>;
