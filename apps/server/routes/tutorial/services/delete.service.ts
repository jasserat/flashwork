import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";
/**
 * @description Delete a tutorial by id
 * @param req - Express request object
 * @param res - Express response object
 * @returns {Promise<void>}
 */
export const deleteTutorialService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deleteTutorial(id);
        Res.success(res, deleted, 200, "tutorial deleted");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
