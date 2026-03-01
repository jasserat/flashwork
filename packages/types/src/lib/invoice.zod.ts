import { z } from "zod";
import { ZPaymentMethod } from "./enum.zod";

export const ZAddService = z.object({
     service: z.string(),
     qtt: z.number(),
     price: z.number(),
});
export type TAddService = z.infer<typeof ZAddService>;

export const ZAddInvoice = z.object({
     invoice_num: z.string(),
     case_id: z.string(),
     address: z.string(),
     phone: z.string(),
     signature: z.string(),
     created_date: z.date(),
     end_date: z.date(),
     terms: z.string(),
     notes: z.string().optional(),
     client_id: z.string(),
     amount: z.number(),
     expiration_date: z.date(),
     payment_method: ZPaymentMethod.optional(),
     services: z.array(ZAddService),
     payed_date: z.date().optional(),
});
export type TAddInvoice = z.infer<typeof ZAddInvoice>;
