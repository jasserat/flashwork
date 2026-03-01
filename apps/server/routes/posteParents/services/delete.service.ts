import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const deletePosteParentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deleted = await DB.deletePosteParent(id);
        Res.success(res, deleted, 200, "poste parent deleted");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const removeTemplateFromPosteParentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { posteParentId, templateId } = req.params;
        const deleted = await DB.removeTemplateFromPosteParent(posteParentId,templateId);
        Res.success(res, deleted, 200, "template unlinked");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
