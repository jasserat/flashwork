import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const updateDocumentTemplateService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, type, language, url } = req.body || {};

        const template = await DB.updateDocumentTemplate(id, {
            ...(name !== undefined ? { name } : {}),
            ...(type !== undefined ? { type } : {}),
            ...(language !== undefined ? { language } : {}),
            ...(url !== undefined ? { url } : {}),
        });

        Res.success(res, template, 200, "template updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
