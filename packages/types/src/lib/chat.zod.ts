import { z } from "zod";
import { ZMessageType } from "./enum.zod";

export const ZSendMessage = z.object({
     content: z.string(),
     senderId: z.string(),
     roomId: z.string(),
     type: ZMessageType.default("TEXT"),
});
export type TSendMessage = z.infer<typeof ZSendMessage>;

export const ZCreateRoom = z.object({
     partner_id: z.string(),
});
export type TCreateRoom = z.infer<typeof ZCreateRoom>;

export const ZGetChat = z.object({
     id: z.string(),
     name: z.string(),
});
export type TGetChat = z.infer<typeof ZGetChat>;
