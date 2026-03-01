import { z } from "zod";

export const ZRole = z.enum(["USER", "RESPONSABLE", "SUPER_ADMIN"]);
export type TRole = z.infer<typeof ZRole>;

export const ZAccountStatus = z.enum(["PENDING", "AVAILABLE", "BLOCKED"]);
export const ZAccountSexe = z.enum(["HOMME", "FEMME", "AUTRE"]);

export type TAccountStatus = z.infer<typeof ZAccountStatus>;

export const ZAppointmentStatus = z.enum(["DONE", "PENDING", "CANCELED"]);
export type TAppointmentStatus = z.infer<typeof ZAppointmentStatus>;

export const ZPaymentMethod = z.enum(["CREDIT_CARD", "PAYPAL"]);
export type TPaymentMethod = z.infer<typeof ZPaymentMethod>;

export const ZStates = z.enum([
    "AB",
    "BC",
    "MB",
    "NB",
    "NL",
    "NS",
    "NT",
    "NU",
    "ON",
    "PE",
    "QC",
    "SK",
    "YT",
]);
export type TStates = z.infer<typeof ZStates>;

export const ZNotificationType = z.enum(["TRACK", "PAYMENT", "DOCUMENT", "MESSAGE", "OTHER"]);
export type TNotificationType = z.infer<typeof ZNotificationType>;

export const ZNotificationStatus = z.enum(["UNREAD", "READ"]);
export type TNotificationStatus = z.infer<typeof ZNotificationStatus>;

export const ZMessageType = z.enum(["TEXT", "VOICE", "IMAGE"]);
export type TMessageType = z.infer<typeof ZMessageType>;
