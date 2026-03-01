import * as DB from "@repo/db";
import {
    TReq,
    TUpdateAccount,
    TUpdateNotification,
    TUpdatePassword,
    TUpdateStatusAccount,
    ZUpdateAccount,
    ZUpdateNotification,
    ZUpdatePassword,
} from "@repo/types";
import * as bcrypt from "bcrypt";
import { Response } from "express";
import "multer";
import { uploadFile } from "../../../utils";
import * as Res from "../../../utils/response";
import * as Session from "../../../utils/session";
import { smtp } from "../../../utils/smtp";
import { hourlyRateChangeTemplate, StatusAccountTemplate } from "./email-template";

/**
 * Updates the account service based on the provided request and response objects.
 *
 * @param {TReq} req - The request object containing data to update the account.
 * @param {Response} res - The response object for sending the update result.
 * @return {Promise<void>} A promise that resolves when the account is successfully updated.
 */
export const updateAccountService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const payload = JSON.parse(req.body.data as string) as Required<TUpdateAccount>;
        ZUpdateAccount.parse(payload);
        const file = req.file as Express.Multer.File;
        if (!req.user) throw new Error("User information is missing");
        const { id: user_id } = req.user;
        let picture: string | undefined = undefined;

        if (file) {
            const { error, fileUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            picture = fileUrl;
        }

        const { password, ...session } = await DB.updateAccount(user_id, payload, picture);
        const token = Session.createToken(session);
        Session.setSession(res, token);

        Res.success(res, session, 200, "Compte a jour !");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Updates the account service based on the provided request and response objects.
 *
 * @param {TReq} req - The request object containing data to update the account.
 * @param {Response} res - The response object for sending the update result.
 * @return {Promise<void>} A promise that resolves when the account is successfully updated.
 */
export const updateAccountPicture = async (req: TReq, res: Response): Promise<void> => {
    try {
        const file = req.file as Express.Multer.File;
        if (!req.user) throw new Error("User information is missing");
        const { id: user_id } = req.user;
        let picture: string | undefined = undefined;

        if (file) {
            const { error, fileUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            picture = fileUrl;
        }
        if (!picture) throw new Error("Aucune image fournie");
        const { password, ...session } = await DB.updateAccountPicture(user_id, picture);

        Res.success(res, session, 200, "Compte a jour !");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Updates the account service based on the provided request and response objects.
 *
 * @param {TReq} req - The request object containing data to update the account.
 * @param {Response} res - The response object for sending the update result.
 * @return {Promise<void>} A promise that resolves when the account is successfully updated.
 */
export const updateAccountSpecimenLink = async (req: TReq, res: Response): Promise<void> => {
    try {
        const file = req.file as Express.Multer.File;
        const { id } = req.params;
        if (!req.user) throw new Error("User information is missing");
        const { id: user_id } = req.user;
        let picture: string | undefined = undefined;

        if (file) {
            const { error, fileUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            picture = fileUrl;
        }
        if (!picture) throw new Error("Aucune image fournie");
        const { password, ...session } = await DB.updateAccountSpecimenLink(
            id ? id : user_id,
            picture
        );

        Res.success(res, session, 200, "Compte a jour !");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};
/**
 * Updates the account service based on the provided request and response objects.
 *
 * @param {TReq} req - The request object containing data to update the account.
 * @param {Response} res - The response object for sending the update result.
 * @return {Promise<void>} A promise that resolves when the account is successfully updated.
 */

export const axiosUpdateAccountAdmin = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { email } = req.body;

        const oldAccount = await DB.getAccountByEmail(email);

        if (!oldAccount) throw new Error("Le compte n'existe pas.");

        const updatedAccount = await DB.updateAdminUpdate(req.body);
        if (!updatedAccount) throw new Error("Échec de la mise à jour du compte.");

        // Vérifie si le taux horaire a changé
        if (oldAccount.tauxhoraire !== updatedAccount.tauxhoraire) {
            const superAdmins = await DB.getAllSuperAdmins();

            if (superAdmins.length > 0) {
                const adminEmails = superAdmins.map((admin) => admin.email).filter(Boolean);

                await smtp.sendMail({
                    from: "Flash Work <sk@growthlabm.com>",
                    to: adminEmails,
                    subject: "Mise à jour du taux horaire",
                    text: `Le taux horaire de ${updatedAccount.name} a été modifié.`,
                    html: hourlyRateChangeTemplate({
                        name: updatedAccount.name,
                        oldRate: Number(oldAccount?.tauxhoraire ?? 0).toFixed(2),
                        newRate: Number(updatedAccount?.tauxhoraire ?? 0).toFixed(2),
                        email: updatedAccount.email,
                        url: `https://staged.flashwork.ca/employe/employe_details/${updatedAccount.id}`,
                    }),
                });
            }
        }

        Res.success(res, updatedAccount, 200, "Compte mis à jour !");
    } catch (error: any) {
        console.error("Error updating account:", error);
        Res.failed(res, null, undefined, undefined, error.message || "Une erreur est survenue.");
    }
};

/**
 * Updates the status of an account based on the provided request parameters.
 *
 * @param {TReq} req - The request object containing the status and account ID.
 * @param {Response} res - The response object for sending the update result.
 * @return {Promise<void>} A promise that resolves when the account status is successfully updated.
 * @throws {Error} If the user role is "USER" or if the user is trying to block their own account.
 */
export const updateAccountStatusService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { status, reason } = req.body as TUpdateStatusAccount;
        const { id } = req.params;

        if (!req.user) throw new Error("User information is missing");
        const { role } = req.user;

        if (role === "USER") throw new Error("Vous n'etes pas autorisé !");
        if (status === "BLOCKED" && id === req.user.id)
            throw new Error("Vous ne pouvez pas bloquer votre compte !");
        if (status === "BLOCKED" && (reason === "" || !reason))
            throw new Error("Veuillez indiquer la raison de votre blocage !");

        const user = await DB.updateAccountStatus(id, status);

        await smtp.sendMail({
            from: "Flash Work <sk@growthlabm.com>",
            to: user.email,
            subject: `Flash Work - Creation de compte`,
            text: "Compte pour le site web Flash Work",
            html: StatusAccountTemplate({ ...user, reason }),
        });
        Res.success(res, user, 200, "Compte mis a jour !");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Updates a notification for the authenticated user.
 *
 * @param {TReq} req - The request object containing the user ID and updated notification payload.
 * @param {Response} res - The response object to send the updated notification or an error.
 * @return {Promise<void>} A promise that resolves with the updated notification or an error.
 */
export const updateNotificationService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const payload = req.body as TUpdateNotification;
        ZUpdateNotification.parse(payload);
        const userId = req.user?.id;

        if (!userId) {
            throw new Error("User ID is not available");
        }
        const notification = await DB.updateNotificationById(userId, payload);
        Res.success(res, notification, 200, "notification");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Updates the password of the authenticated user.
 *
 * @param {TReq} req - The request object containing the user ID and updated password payload.
 * @param {Response} res - The response object to send the updated password or an error.
 * @return {Promise<void>} A promise that resolves with the updated password or an error.
 */
export const updatePasswordService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) throw new Error("User information is missing");
        const { id, email } = req.user;
        const payload = req.body as TUpdatePassword;
        ZUpdatePassword.parse(payload);

        const account = await DB.getAccountByEmail(email);
        if (!account) throw new Error("Account not found");
        const { password } = account;
        const isCorrect = await bcrypt.compare(payload.old_password, password);

        if (!isCorrect) throw new Error("Mot de passe incorrect");

        const hashedPassword = await bcrypt.hash(payload.new_password, 10);
        await DB.updatePassword(hashedPassword, id);

        Res.success(res, null, 200, "Mot de passe mis a jour");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Updates the password of the authenticated user.
 *
 * @param {TReq} req - The request object containing the user ID and updated password payload.
 * @param {Response} res - The response object to send the updated password or an error.
 * @return {Promise<void>} A promise that resolves with the updated password or an error.
 */
export const updatePassword = async (req: TReq, res: Response): Promise<void> => {
    try {
        const payload = req.body;
        const account = await DB.getAccountByEmail(payload.email);
        if (!account) throw new Error("Account not found");

        const hashedPassword = await bcrypt.hash(payload.new_password, 10);
        await DB.updatePasswordservice(hashedPassword, account.email);

        Res.success(res, null, 200, "Mot de passe mis a jour");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};
/**
 * Updates a responsable's information (enterpriseId, name, birthDate, sexe).
 * Only accessible by SUPER_ADMIN.
 *
 * @param {TReq} req - Request containing responsable ID in params and update data in body.
 * @param {Response} res - Response to return updated responsable info or error.
 */
export const updateResponsable = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (req.user?.role !== "SUPER_ADMIN") {
            Res.failed(res, null, 403, "Access denied. Only SUPER_ADMIN can update responsables.");
            return;
        }

        const data = req.body;
        const { id } = req.params;

        const updated = await DB.updateResponsable(id, data);

        Res.success(res, updated, 200, "Responsable mis à jour avec succès.");
    } catch (error) {
        console.log(error);
        Res.failed(res, null, 500, "Failed to update responsable", error);
    }
};

/**
 * Updates a responsable's information (enterpriseId, name, birthDate, sexe).
 * Only accessible by SUPER_ADMIN.
 *
 * @param {TReq} req - Request containing responsable ID in params and update data in body.
 * @param {Response} res - Response to return updated responsable info or error.
 */
export const updateSevenShift = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (req.user?.role !== "RESPONSABLE" && req.user?.role !== "SUPER_ADMIN") {
            Res.failed(
                res,
                null,
                403,
                "Access denied. Only SUPER_ADMIN or RESPONSABLE can update 7Shifts."
            );
            return;
        }

        const data = req.body;
        const { id } = req.params;

        const updated = await DB.saveSevenShift(id, data.sevenShift, data.companyId);

        Res.success(res, updated, 200, "7Shifts mis à jour avec succès.");
    } catch (error) {
        Res.failed(res, null, 500, "Échec de la mise à jour de 7Shifts", error);
    }
};

/**
 * Updates a responsable's information (enterpriseId, name, birthDate, sexe).
 * Only accessible by SUPER_ADMIN.
 *
 * @param {TReq} req - Request containing responsable ID in params and update data in body.
 * @param {Response} res - Response to return updated responsable info or error.
 */
export const updateSevenShiftUserID = async (req: TReq, res: Response): Promise<void> => {
    try {
        const data = req.body;
        if (!req.user) {
            Res.failed(res, null, 401, "User information is missing");
            return;
        }
        const { id } = req.user;

        const updated = await DB.saveSevenShiftUserID(data.sevenshiftUserId, id);

        Res.success(res, updated, 200, "7Shifts mis à jour avec succès.");
    } catch (error) {
        Res.failed(res, null, 500, "Échec de la mise à jour de 7Shifts", error);
    }
};

/**
 * Updates a responsable's information (enterpriseId, name, birthDate, sexe).
 * Only accessible by SUPER_ADMIN.
 *
 * @param {TReq} req - Request containing responsable ID in params and update data in body.
 * @param {Response} res - Response to return updated responsable info or error.
 */
export const updateSevenShiftUserIDAdmin = async (req: TReq, res: Response): Promise<void> => {
    try {
        const data = req.body;
        if (!req.user) {
            Res.failed(res, null, 401, "User information is missing");
            return;
        }
        const { id } = req.params;

        const updated = await DB.saveSevenShiftUserID(data.sevenshiftUserId, id);

        Res.success(res, updated, 200, "7Shifts mis à jour avec succès.");
    } catch (error) {
        Res.failed(res, null, 500, "Échec de la mise à jour de 7Shifts", error);
    }
};
