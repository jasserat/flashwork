import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const updateDocumentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const updated = await DB.updateDocument(id, req.body);
        Res.success(res, updated, 200, "document updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
