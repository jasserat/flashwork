import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import { uploadFile } from "../../../utils";
import * as Res from "../../../utils/response";

export const updateEnterpriseService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const file = req.file as Express.Multer.File;
        let picture: string | undefined = undefined;

        if (file) {
            const { error, fileUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            picture = fileUrl;
        }
        const updated = await DB.updateEnterprise(id, { ...req.body, picture });
        Res.success(res, updated, 200, "enterprise updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const updateTipPolicyUrl = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const file = req.file as Express.Multer.File;
        let picture: string | undefined = undefined;

        if (file) {
            const { error, fileUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            picture = fileUrl;
        }
        if (!picture) throw new Error("No file uploaded");
        const updated = await DB.updateTipPolicyUrl(id, picture);
        Res.success(res, updated, 200, "enterprise updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
