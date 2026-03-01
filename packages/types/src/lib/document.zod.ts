import { z } from "zod";

export const ZCreateDocument = z.object({
    title: z.string(),
    file_url: z.string(),
    user_id: z.string(),
    case_id: z.string(),
    name :z.string(),
    signNeeded: z.boolean(),
    type: z.enum([
        "CONTRAT_DE_TRAVAIL",
        "T4_RELEVE1",
    ])
});
export type TCreateDocument = z.infer<typeof ZCreateDocument>;

export const ZUpdateDocument = z.object({
    title: z.string(),
    id: z.string(),
});
export type TUpdateDocument = z.infer<typeof ZUpdateDocument>;

export const ZAskForDocument = z.object({
    case_id: z.string(),
    description: z.string(),
});
export type TAskForDocument = z.infer<typeof ZAskForDocument>;
