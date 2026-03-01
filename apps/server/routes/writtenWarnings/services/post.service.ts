import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const createWrittenWarningService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const data = req.body as DB.TCreateWrittenWarningInput;
        const result = await DB.createWrittenWarning(data);
        Res.success(res, result);
    } catch (err) {
        Res.failed(res, err);
    }
};
