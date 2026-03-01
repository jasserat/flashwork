import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const createDocumentTemplateService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { name, type, language, url } = req.body || {};
        if (!name || !type) {
            Res.failed(res, null, 400, "name and type are required");
            return;
        }
        const template = await DB.createDocumentTemplate({
            name,
            type,
            language: language ?? "FR",
            url: url ?? null,
        });
        Res.success(res, template, 201, "template created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
