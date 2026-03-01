import { z } from "zod";
import { ZNotificationStatus, ZNotificationType } from "./enum.zod";

export const ZCreateNotification = z.object({
     content: z.string(),
     status: ZNotificationStatus.optional(),
     type: ZNotificationType,
     room_id: z.string().optional(),
});
export type TCreateNotification = z.infer<typeof ZCreateNotification>;
