import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";
export const getAllWrittenWarningsService = async (_req: TReq, res: Response): Promise<void> => {
    try {
        const result = await DB.getAllWrittenWarnings();
        Res.success(res, result);
    } catch (err) {
        Res.failed(res, err);
    }
};

export const getWrittenWarningsByAccountService = async (
    req: TReq,
    res: Response
): Promise<void> => {
    try {
        const { accountId } = req.params;
        const result = await DB.getWrittenWarningsByAccount(accountId);
        Res.success(res, result);
    } catch (err) {
        Res.failed(res, err);
    }
};
