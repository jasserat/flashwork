import * as DB from "@repo/db";
import { TCreateDocument, TReq } from "@repo/types";
import { Response } from "express";
import { uploadFile } from "../../../utils";
import * as Res from "../../../utils/response";

export const createDocumentService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const payload = JSON.parse(req.body.data as string) as Required<TCreateDocument>;
        console.log(payload);
        const file = req.file as Express.Multer.File;

        let fileUrl: string | undefined;

        if (file) {
            const { error, fileUrl: uploadedUrl, errorMessage } = await uploadFile(file);
            if (error) throw new Error(errorMessage);
            fileUrl = uploadedUrl;
        }
        if (!fileUrl) {
            throw new Error("File upload failed");
        }

        const document = await DB.createDocument({
            ...payload,
            url: fileUrl,
            signNeeded: false,
        });

        Res.success(res, document, 201, "document created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
