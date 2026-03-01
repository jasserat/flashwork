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

export const deleteTicketService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deleteTicket(id);
        Res.success(res, deleted, 200, "ticket deleted");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
