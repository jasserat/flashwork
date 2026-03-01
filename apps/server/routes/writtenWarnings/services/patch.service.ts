import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";

import * as Res from "../../../utils/response";

export const updateWrittenWarningService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const result = await DB.updateWrittenWarning(id, req.body);
        Res.success(res, result);
    } catch (err) {
        Res.failed(res, err);
    }
};
