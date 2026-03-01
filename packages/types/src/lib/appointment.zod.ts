import { z } from "zod";

export const ZCreateAppointment = z.object({
     name: z.string(),
     date: z.date(),
     client_id: z.string(),
});
export type TCreateAppointment = z.infer<typeof ZCreateAppointment>;

export const ZCreateAvailabilityAppointment = z.object({
     from: z.date(),
     to: z.date(),
});
export type TCreateAvailabilityAppointment = z.infer<typeof ZCreateAvailabilityAppointment>;
