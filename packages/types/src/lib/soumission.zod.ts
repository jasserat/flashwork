import { z } from "zod";

/**
 * 1) CREATE SUBMISSION
 *    The admin ID typically comes from auth/session, so we won't accept it directly from the client.
 *    We at least need a client ID and any relevant submission fields.
 */
export const ZCreateSubmission = z.object({
    // The ID of the client this submission is for
    clientId: z.string(),

    // Example monetary fields (all optional)
    surplusMenageMontant: z.number().optional(),
    fissurationMontant: z.number().optional(),
    reparationAsphalteMontant: z.number().optional(),
    scellantAsphalteMontant: z.number().optional(),
    lignageStationnementMontant: z.number().optional(),
    note: z.string().optional(),
    montant: z.number().optional(),
    tps: z.number().optional(),
    tvq: z.number().optional(),
    total: z.number().optional(),
});

export type TCreateSubmission = z.infer<typeof ZCreateSubmission>;

/**
 * 2) GET ALL SUBMISSIONS BY ADMIN (OPTIONALLY FILTERED BY CLIENT)
 *    Could be a query schema if you accept them as query parameters:
 *    e.g. ?adminId=123&clientId=456
 */
export const ZGetAllSubmissionsByAdmin = z.object({
    adminId: z.string(),
    clientId: z.string().optional(), // If provided, filter by this client
});

export type TGetAllSubmissionsByAdmin = z.infer<typeof ZGetAllSubmissionsByAdmin>;

/**
 * 3) GET ALL SUBMISSIONS BY CLIENT
 *    If you have an endpoint that retrieves all submissions for a specific client:
 *    e.g. GET /submissions/client/:clientId
 */
export const ZGetAllSubmissionsByClient = z.object({
    clientId: z.string(),
});

export type TGetAllSubmissionsByClient = z.infer<typeof ZGetAllSubmissionsByClient>;

/**
 * 4) UPDATE SUBMISSION (BY ADMIN)
 *    Typically includes the submission ID to update and a partial set of fields.
 *    In your application logic, you’d also confirm the request is coming from an ADMIN.
 */
export const ZUpdateSubmission = z.object({
    submissionId: z.number(), // The primary key ID for the Submission
    surplusMenageMontant: z.number().optional(),
    fissurationMontant: z.number().optional(),
    reparationAsphalteMontant: z.number().optional(),
    scellantAsphalteMontant: z.number().optional(),
    lignageStationnementMontant: z.number().optional(),
    note: z.string().optional(),
    montant: z.number().optional(),
    tps: z.number().optional(),
    tvq: z.number().optional(),
    total: z.number().optional(),
});

export type TUpdateSubmission = z.infer<typeof ZUpdateSubmission>;
