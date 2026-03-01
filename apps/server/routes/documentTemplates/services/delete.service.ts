import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const deleteDocumentTemplateService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deleteDocumentTemplate(id);
        Res.success(res, deleted, 200, "template deleted");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
