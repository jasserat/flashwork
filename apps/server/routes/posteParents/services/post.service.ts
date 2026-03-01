import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const createPosteParentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { name, description, enterpriseId } = req.body || {};
        if (!name) {
            Res.failed(res, null, 400, "name is required");
            return;
        }
        const parent = await DB.createPosteParent({ name, description: description ?? null, enterpriseId: enterpriseId ?? null });
        Res.success(res, parent, 201, "poste parent created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const addTemplateToPosteParentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { templateId, required, order } = req.body || {};
        if (!templateId) {
            Res.failed(res, null, 400, "templateId is required");
            return;
        }
        const link = await DB.addTemplateToPosteParent({
            posteParentId: id,
            templateId,
            required: required ?? true,
            order: order ?? 0,
        });
        Res.success(res, link, 201, "template linked");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
