import { z } from "zod";
import { ZAccountSexe, ZAccountStatus, ZRole } from "./enum.zod";

export const ZRegisterAccount = z.object({
    name: z.string().min(5, "Votre nom doit avoir au moins 5 caractères."),
    email: z.string().email("Veuillez entrer une adresse e-mail valide."),
    phone: z.string().min(10, "Veuillez entrer un numéro de téléphone valide."),
    password: z.string().min(5, "Votre mot de passe doit avoir au moins 5 caractères."),
    confirm_password: z.string(),
});
export type TRegisterAccount = z.infer<typeof ZRegisterAccount>;

export const ZUpdateNotification = z.object({
    n_document: z.boolean(),
    n_message: z.boolean(),
    n_payment: z.boolean(),
    n_track: z.boolean(),
});
export type TUpdateNotification = z.infer<typeof ZUpdateNotification>;

const ZClientType = z.enum(["INDIVIDUAL", "COMPANY"]);

export const ZCreateAccount = z.object({
    // Required fields
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    password: z.string(),
    sexe: ZAccountSexe.optional(),
    birthDate: z.coerce.date().optional(),

    // Optional enumerations
    role: ZRole.optional(), // defaults to USER in your model
    client_type: ZClientType.optional(), // defaults to INDIVIDUAL
    status: ZAccountStatus.optional(), // defaults to AVAILABLE

    // Picture (optional)
    picture: z.string().optional(),

    // Address fields (optional)
    addressLine1: z.string().optional(),
    addressLine2: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
    job: z.string().optional(),
    enterpriseId: z.string().optional(),
    matricule: z.string().optional(),
    // Individual-specific fields
    // date_of_birth as a Date -> might need to parse from a string
    date_of_birth: z.coerce.date().optional(),
    personal_id_number: z.string().optional(),

    // Company-specific fields
    company_name: z.string().optional(),
    company_registration_number: z.string().optional(),
    company_contact_person: z.string().optional(),
    company_phone: z.string().optional(),
    industry: z.string().optional(),
});

export type TCreateAccount = z.infer<typeof ZCreateAccount>;

export const ZLoginAccount = z.object({
    email: z.string().email("Veuillez entrer une adresse e-mail valide."),
    password: z.string().min(5, "Votre mot de passe doit avoir au moins 5 caractères."),
});
export type TLoginAccount = z.infer<typeof ZLoginAccount>;

export const ZUpdateAccount = z.object({
    // Client type: INDIVIDUAL or COMPANY
    id: z.string().optional(),
    client_type: z.enum(["INDIVIDUAL", "COMPANY"]).optional(),
    // Basic Information
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    // Address Fields
    addressLine1: z.string().optional(),
    addressLine2: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
    // Individual-Specific Fields
    date_of_birth: z.coerce.date().optional(),
    personal_id_number: z.string().optional(),
    // Company-Specific Fields
    num_employees: z.coerce.number().optional(),
    company_name: z.string().optional(),
    company_registration_number: z.string().optional(),
    company_contact_person: z.string().optional(),
    company_phone: z.string().optional(),
    industry: z.string().optional(),
});

export type TUpdateAccount = z.infer<typeof ZUpdateAccount>;

export const ZUpdateStatusAccount = z.object({
    status: ZAccountStatus,
    reason: z.string().optional(),
});
export type TUpdateStatusAccount = z.infer<typeof ZUpdateStatusAccount>;

export const ZUpdatePassword = z
    .object({
        old_password: z.string(),
        new_password: z.string(),
        confirm_password: z.string(),
    })
    .refine((data) => data.confirm_password === data.new_password, {
        path: ["confirm_password"],
        message: "Les mots de passe ne sont pas identiques.",
    });
export type TUpdatePassword = z.infer<typeof ZUpdatePassword>;

export const ZConfirmCode = z.object({
    code: z.string(),
    token: z.string(),
});
export type TConfirmCode = z.infer<typeof ZConfirmCode>;

export const TicketTypeEnum = z.enum(["PLAINTE", "DEMANDE"]);
