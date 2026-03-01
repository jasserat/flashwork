import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";
/**
 * @description Service to delete a ticket by its ID
 * @param {TReq} req - The request object
 * @param {Response} res - The response object
 * @returns {Promise<void>} - A promise that resolves to void
 */

export const deleteResponsable = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deleteResponsable(id);
        Res.success(res, deleted, 200, "Responsable supprimé");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

/**
 * @description Service to delete a ticket by its ID
 * @param {TReq} req - The request object
 * @param {Response} res - The response object
 * @returns {Promise<void>} - A promise that resolves to void
 */

export const deletUser = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deletUser(id);
        Res.success(res, deleted, 200, "Employee supprimé");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
