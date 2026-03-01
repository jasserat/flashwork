import { z } from "zod";

export const ZStatistics = z.object({
     revenus: z.number(),
     clients: z.number(),
     commades: z.number(),
});
export type TStatistics = z.infer<typeof ZStatistics>;

export const ZGetStatistics = z.object({
     start_date: z.date(),
     end_date: z.date(),
});
export type TGetStatistics = z.infer<typeof ZGetStatistics>;
