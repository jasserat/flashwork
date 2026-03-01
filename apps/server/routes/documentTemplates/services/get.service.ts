import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const listDocumentTemplatesService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { type, language } = req.query as Record<string, string | undefined>;
        const templates = await DB.listDocumentTemplates({ type: type || undefined, language: language || undefined });
        Res.success(res, templates, 200, "document templates");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getDocumentTemplateByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const template = await DB.getDocumentTemplateById(id);
        if (!template) {
            Res.failed(res, null, 404, "Document template not found");
            return;
        }
        Res.success(res, template, 200, "document template");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
