import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import "multer";
import { deleteSession } from "../../../utils";
import * as Res from "../../../utils/response";

/**
 * Retrieves the session service based on the request object and response object.
 *
 * @param {TReq} req - The request object containing session information.
 * @param {Response} res - The response object for sending the session data.
 * @return {Promise<void>} A promise that resolves with the session data or an error.
 */
export const getSessionService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const session = req.user;
        Res.success(res, session, 200, "session");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves the notification for the user based on the user ID.
 *
 * @param {TReq} req - The request object containing the user ID.
 * @param {Response} res - The response object to send the notification.
 * @return {Promise<void>} A promise that resolves with the retrieved notification or an error.
 */
export const getNotificationService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const notification = await DB.getNotifications(req.user.id);
        Res.success(res, notification, 200, "notification");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Logs out the user by deleting the session and sending a success response.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the success message.
 * @return {Promise<void>} A promise that resolves with no value.
 * @throws {Error} If there is an error deleting the session.
 */
export const logoutService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const { id } = req.user;

        const relations = await DB.getRelations(id);

        relations.forEach((relations) => {
            const { id } = relations;

            req.socket.emit(`session-${id}`, {
                id,
                connected: false,
            });
        });

        deleteSession(res);
        Res.success(res, null, 200, "au revoir !");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves all profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getProfileInfos = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const { id: user_id } = req.user;
        const Account = await DB.getProfileInfo(user_id);
        Res.success(res, Account, 200, "Account");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves all profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getEmployeesByResponsableId = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const { id: responsableId } = req.user;
        console.log(responsableId);
        const Account = await DB.getEmployeesByResponsableId(responsableId);
        Res.success(res, Account, 200, "Account");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};
/**
 * Retrieves all profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getAllUsers = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (req.user?.role !== "SUPER_ADMIN") {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const Account = await DB.getAllUsers();
        Res.success(res, Account, 200, "Account");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves all profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getAllResponsablesWithEnterprise = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (req.user?.role !== "SUPER_ADMIN") {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const Account = await DB.getAllResponsablesWithEnterprise();
        Res.success(res, Account, 200, "Account");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves  profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getResponsableByAccountId = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const Account = await DB.getResponsableByAccountId(id);
        Res.success(res, Account, 200, "Account");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves  profile Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getClinetInforforDocument = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const Account = await DB.getClinetInforforDocument(parseInt(id));
        Res.success(res, Account, 200, "Account");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};

/**
 * Retrieves  7Shifts Info from the database.
 *
 * @param {TReq} req - The request object containing the user information.
 * @param {Response} res - The response object for sending the Account.
 * @return {Promise<void>} A promise that resolves with the Account or an error.
 */
export const getClinetSevenShiftKey = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const Account = await DB.getSevenShift(id);
        Res.success(res, Account, 200, "7Shifts");
        return;
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
        return;
    }
};
