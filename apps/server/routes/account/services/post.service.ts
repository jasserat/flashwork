import * as DB from "@repo/db";
import {
    TConfirmCode,
    TCreateAccount,
    TLoginAccount,
    TReq,
    ZConfirmCode,
    ZCreateAccount,
    ZLoginAccount,
} from "@repo/types";
import * as bcrypt from "bcrypt";
import { Response } from "express";
import jwt from "jsonwebtoken";
import "multer";
import path from "path";
import { createToken, setSession } from "../../../utils";
import { generate_code } from "../../../utils/generate_code";
import * as Res from "../../../utils/response";
import { smtp } from "../../../utils/smtp";
import {
    AppointmentEmailTemplate,
    confirmLoginTemplate,
    newEmployeeTemplate,
    passwordUpdateMailTemplate,
} from "./email-template";

/**
 * Creates a super admin account with the provided data and sends a response.
 *
 * @param {Response} res - The response object for sending responses.
 * @param {TReq} req - The request object.
 * @param {Required<TCreateAccount>} data - The required data for creating a super admin account.
 * @return {Promise<void>} A promise that resolves when the super admin account is created and a response is sent.
 */
export const createAccountWithRoleService = async (req: TReq, res: Response): Promise<void> => {
    try {
        console.log("ss");
        const data = req.body;

        const accountsNumber = await DB.getCountAccounts();
        // if (accountsNumber > 0 && req.user?.role !== "SUPER_ADMIN") {
        //     Res.failed(res, null, 400, "Vous n'etes pas autorisé !");
        //     return;
        // }

        const account = await DB.getAccountByEmail(data.email);
        if (account) {
            Res.failed(res, null, 400, "Un compte existe déjà avec cette adresse e-mail");
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);
        console.log(data);
        const createdAccount = await DB.createAccountSuperAdmin(
            {
                ...data,
                password: hashedPassword,
            },
            data.enterpriseId,
            req.user?.id as string
        );
        console.log(req.user?.id);
        console.log(path.join(__dirname, ""));
        await smtp.sendMail({
            from: "Flash Work <sk@growthlabm.com>",
            to: data.email,
            subject: `Flash Work - Creation de compte`,
            text: "Compte pour le site web Flash Work",
            html: AppointmentEmailTemplate(data),
        });
        const { password, ...payload } = createdAccount;
        Res.success(res, payload, 201, "Compte crée avec succès");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Creates a login service with the provided data and handles the authentication process.
 *
 * @param {Response} res - The response object for sending responses.
 * @param {TReq} req - The request object.
 * @param {Required<TLoginAccount>} data - The required data for logging in.
 * @return {Promise<void>} A promise that resolves when the login process is completed.
 */
export const loginService = async (req: TReq, res: Response): Promise<void> => {
    try {
        // 1. Validate incoming data
        const data = req.body as Required<TLoginAccount>;
        ZLoginAccount.parse(data);

        // 2. Check if account exists
        const account = await DB.getAccountByEmail(data.email);
        if (!account) {
            Res.failed(res, null, 400, "Compte inexistant");
            return;
        }

        // 3. Check password
        const { password, ...payload } = account;
        const isMatch = await bcrypt.compare(data.password, password);
        if (!isMatch) {
            Res.failed(res, null, 400, "Mot de passe ou e-mail incorrect");
            return;
        }

        // 4. Create a 2FA code
        const code = generate_code();

        const generateCode = await DB.createCode({
            code,
            email: payload.email,
            expiration_date: new Date(Date.now() + 3 * 60 * 60 * 1000),
        });
        // 5. Generate an ephemeral token referencing the created code

        // 6. Generate an ephemeral token referencing the created code
        const token = jwt.sign(
            {
                id: generateCode.id,
            },
            process.env.JWT_SECRET as string,
            {
                expiresIn: "3h",
            }
        );

        // 7. Create email content (code only—no link)
        const content = confirmLoginTemplate({
            code,
            name: payload.name,
            url: ``,
        });

        // 8. Send the code by email
        await smtp.sendMail({
            from: "Flash Work <sk@growthlabm.com>",
            to: payload.email,
            subject: "Flash Work - Confirmation 2FA",
            text: `Bonjour ${payload.name},\n\nVotre code de vérification est : ${code}.\n\nMerci.`,
            html: content,
        });

        // 9. Return ephemeral token to the client
        Res.success(res, { token }, 200, "Un email de confirmation a été envoyé");
        return;
    } catch (error) {
        // Handle errors
        console.log(error);
        Res.failed(res, null, 500, "Une erreur est survenue", error);
        return;
    }
};
/**
 * Confirms a code service.
 *
 * @param {TReq} req - The request object.
 * @param {Response} res - The response object.
 * @return {Promise<void>} A promise that resolves when the code is confirmed.
 */
export const confirmCodeService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const payload = req.body as TConfirmCode;
        ZConfirmCode.parse(payload);
        const { token, code } = payload;
        const { id } = jwt.verify(token, process.env.JWT_SECRET as string) as {
            id: string;
        };
        console.log(id);
        const tokenCode = await DB.getCode(id, code);
        if (!tokenCode) throw new Error("Ce code a etat utilise !");

        await DB.consumeCode(id);
        const account = await DB.getAccountByEmail(tokenCode.email);
        if (!account) {
            throw new Error("Account not found");
        }
        const { password, ...user } = account;

        const relations = await DB.getRelations(user.id);

        relations?.forEach((relations) => {
            console.log(relations);
            const { id } = relations;

            req.socket.emit(`session-${id}`, {
                id: user.id,
                connected: true,
            });
        });

        const newToken = createToken(user);
        setSession(res, newToken);

        Res.success(res, user, 200, "Connexion reussie");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Creates an account service with the given data and sends a response.
 *
 * @param {TReq} req - The request object containing the required data for creating an account.
 * @param {Response} res - The response object for sending the response.
 * @return {Promise<void>} A promise that resolves when the account is created and a response is sent.
 * @throws {Error} If there is an error creating the account.
 */
export const createAccountService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const data = req.body as Required<TCreateAccount>;
        ZCreateAccount.parse(data);
        const account = await DB.getAccountByEmail(data.email);
        if (account) {
            Res.failed(res, null, 400, "Un compte existe déjà avec cette adresse e-mail");
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);
        const { role } = req.user ?? {};
        if (!role) throw new Error("Utilisateur non authentifié !");
        if (role === "USER") throw new Error("Vous n'etes pas autorisé !");
        const { password, ...payload } = await DB.createAccount(
            {
                ...data,
                role: "USER",
                password: hashedPassword,
            },
            (req.user?.id as string) ||
                (() => {
                    throw new Error("Utilisateur non authentifié !");
                })()
        );
        if (payload.job === "Employé") {
            const superAdmins = await DB.getAllSuperAdmins();

            if (superAdmins.length > 0) {
                const recipients = superAdmins.map((admin) => admin.email).join(",");

                await smtp.sendMail({
                    from: "Flash Work <sk@growthlabm.com>",
                    to: recipients,
                    subject: `Nouveau compte employé créé`,
                    text: `Un nouveau compte employé a été créé sur Flash Work.`,
                    html: newEmployeeTemplate({
                        name: payload.name,
                        email: payload.email,
                        enterprise: payload?.enterprise.name || "", // add if needed
                        url: `https://staged.flashwork.ca/employe/employe_details/${payload.id}`,
                    }),
                });
            }
        }
        await smtp.sendMail({
            from: "Flash Work <sk@growthlabm.com>",
            to: data.email,
            subject: `Flash Work - Creation de compte`,
            text: "Compte pour le site web Flash Work",

            html: AppointmentEmailTemplate({
                email: data.email,
                name: data.name,
                password: data.password,
                enterpriseName: payload.enterprise.name || "",
            }),
        });
        Res.success(res, payload, 201, "Compte crée avec succès");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * GetAllShiftsByUser
 * Reads from cached SevenShiftsSnapshot (not the 7shifts API).
 * Supports multiple companies and optional locationId query param.
 * Query: start, end, companyId, [locationId]
 */
export const GetAllShiftsByUser = async (req: TReq, res: Response): Promise<void> => {
    const { start, end, companyId, locationId } = req.query;

    if (typeof start !== "string" || typeof end !== "string" || typeof companyId !== "string") {
        res.status(400).json({
            error: "Missing or invalid required query parameters: start, end, companyId",
        });
        return;
    }

    const startDate = new Date(start);
    const endDate = new Date(end);
    const companyIdNum = Number(companyId);
    const locationIdNum =
        typeof locationId === "string" && locationId.trim() ? Number(locationId) : undefined;

    if (
        Number.isNaN(companyIdNum) ||
        (locationIdNum !== undefined && Number.isNaN(locationIdNum))
    ) {
        res.status(400).json({ error: "companyId/locationId must be numbers" });
        return;
    }

    try {
        // 1) Load best snapshot for this range/scope
        const snap = await DB.findSnapshotForRange({
            companyId: companyIdNum,
            start: startDate,
            end: endDate,
            locationId: locationIdNum ?? null,
        });

        if (!snap) {
            res.status(404).json({
                error: "No cached snapshot found for this company (and location). Trigger a refresh first.",
            });
            return;
        }

        // 2) Pull shifts array out of payload
        const shifts = DB.extractShiftsArray(snap.payload);

        // 3) Filter to requested window & exclude deleted/draft (if present on shift)
        const inRange = shifts.filter((s) => {
            const sStart = new Date(s.start);
            const sEnd = new Date(s.end);
            if (Number.isNaN(sStart.getTime()) || Number.isNaN(sEnd.getTime())) return false;

            // overlap with [startDate, endDate]
            const overlaps = sStart <= endDate && sEnd >= startDate;

            const notDeleted =
                s.deleted !== true && s.include_deleted !== true && s.soft_deleted !== true;
            const notDraft = s.draft !== true && s.include_draft !== true;

            return overlaps && notDeleted && notDraft;
        });

        // 4) Build user map from snapshot itself (no extra API calls)
        const userMap: Record<string, string> = {};
        for (const s of inRange) {
            const uid = String(s.user_id ?? "");
            if (!uid) continue;
            if (!userMap[uid]) {
                userMap[uid] = DB.userNameFromShift(s) ?? `Unknown (${uid})`;
            }
        }

        // 5) Enrich
        const finalShifts = inRange.map((s) => {
            const uid = String(s.user_id ?? "");
            return { ...s, user_name: userMap[uid] ?? `Unknown (${uid})` };
        });

        res.status(200).json({
            data: finalShifts,
            meta: { source: "snapshot", snapshotId: snap.id },
        });
    } catch (error: any) {
        console.error("Error in GetAllShiftsByUser (snapshot):", error);
        res.status(500).json({ error: error.message ?? "Internal server error" });
    }
};

/**
 * GetScheduledShiftByUser
 * Emulates 7shifts "scheduled" check using the cached snapshot.
 * Query: userId, companyId, [locationId], [gracePeriod=min]
 * Returns: { data: shift | null, meta: { ... } }
 */
export const GetScheduledShiftByUser = async (req: TReq, res: Response): Promise<void> => {
    const { userId, companyId, locationId, gracePeriod } = req.query;

    if (typeof userId !== "string" || typeof companyId !== "string") {
        res.status(400).json({ error: "Missing required parameters: userId, companyId" });
        return;
    }

    const companyIdNum = Number(companyId);
    const locationIdNum =
        typeof locationId === "string" && locationId.trim() ? Number(locationId) : undefined;

    if (
        Number.isNaN(companyIdNum) ||
        (locationIdNum !== undefined && Number.isNaN(locationIdNum))
    ) {
        res.status(400).json({ error: "companyId/locationId must be numbers" });
        return;
    }

    // Default grace period: 0 minutes if not provided
    const gpMin = typeof gracePeriod === "string" && gracePeriod.trim() ? Number(gracePeriod) : 0;
    if (Number.isNaN(gpMin) || gpMin < 0) {
        res.status(400).json({ error: "gracePeriod must be a non-negative number of minutes" });
        return;
    }

    const now = new Date();
    // Use a wide range around "now" to ensure we pick a snapshot overlapping today
    const rangeStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); // last 7 days
    const rangeEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // next 7 days

    try {
        const snap = await DB.findSnapshotForRange({
            companyId: companyIdNum,
            start: rangeStart,
            end: rangeEnd,
            locationId: locationIdNum ?? null,
        });

        if (!snap) {
            res.status(404).json({
                error: "No cached snapshot found for this company (and location). Trigger a refresh first.",
            });
            return;
        }

        const shifts = DB.extractShiftsArray(snap.payload);

        // Check if "now" is within any of the user's shifts (with grace window)
        const gpMs = gpMin * 60 * 1000;
        const userIdStr = String(userId);

        const match = shifts.find((s) => {
            const uid = String(s.user_id ?? "");
            if (uid !== userIdStr) return false;
            const sStart = new Date(s.start);
            const sEnd = new Date(s.end);
            if (Number.isNaN(sStart.getTime()) || Number.isNaN(sEnd.getTime())) return false;

            const windowStart = new Date(sStart.getTime() - gpMs);
            const windowEnd = new Date(sEnd.getTime() + gpMs);
            const notDeleted =
                s.deleted !== true && s.include_deleted !== true && s.soft_deleted !== true;
            const notDraft = s.draft !== true && s.include_draft !== true;

            return notDeleted && notDraft && now >= windowStart && now <= windowEnd;
        });

        // Enrich the single match with user_name if found
        const enriched =
            match &&
            ({
                ...match,
                user_name: DB.userNameFromShift(match) ?? `Unknown (${userIdStr})`,
            } as any);

        res.status(200).json({
            data: enriched ?? null,
            meta: {
                source: "snapshot",
                snapshotId: snap.id,
                checkedAt: now.toISOString(),
                gracePeriodMinutes: gpMin,
            },
        });
    } catch (error: any) {
        console.error("Error in GetScheduledShiftByUser (snapshot):", error);
        res.status(500).json({ error: error.message ?? "Internal server error" });
    }
};

/**
 * Retrieves  profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const updatePasswordMail = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        console.log("updatePasswordMail", id);
        const data = req.body;
        const account = await DB.getAccountByEmail(data.email);
        if (!account) {
            Res.failed(res, null, 400, "Compte inexistant");
            return;
        }
        await smtp.sendMail({
            from: "Flash Work <sk@growthlabm.com>",
            to: data.email,
            subject: "Flash Work – Réinitialisation de mot de passe",
            text: `Un code de vérification a été envoyé à votre adresse pour réinitialiser votre mot de passe. Code : ${data.code}`,
            html: passwordUpdateMailTemplate({
                email: data.email,
                code: data.code,
            }),
        });

        Res.success(res, null, 200, "updatePasswordMail");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};
