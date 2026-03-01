import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const updatePosteParentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, description } = req.body || {};

        const parent = await DB.updatePosteParent(id, {
            ...(name !== undefined ? { name } : {}),
            ...(description !== undefined ? { description } : {}),
        });

        Res.success(res, parent, 200, "poste parent updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const updatePosteParentTemplateLinkService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { linkId } = req.params;
        const { required, order } = req.body || {};

        const link = await DB.updatePosteParentTemplateLink(linkId, {
            ...(required !== undefined ? { required } : {}),
            ...(order !== undefined ? { order } : {}),
        });

        Res.success(res, link, 200, "link updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const reorderPosteParentTemplatesService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { items } = req.body || {};

        if (!Array.isArray(items)) {
            Res.failed(res, null, 400, "items must be an array");
            return;
        }

        const result = await DB.reorderPosteParentTemplates({ posteParentId: id, items });
        Res.success(res, result, 200, "reordered");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
