import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import { uploadFile } from "../../../utils";
import * as Res from "../../../utils/response";

type FormValues = {
    title: string;
    desc: string;
    link: string;
    enterpriseId?: string;
    status: number;
    file: FileList;
};

export const createTutorialService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const payload = JSON.parse(req.body.data as string) as Required<FormValues>;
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

        const tutorial = await DB.createTutorial({
            ...payload,
            link: fileUrl,
            files: [
                {
                    link: fileUrl,
                    title: payload.title,
                },
            ],
        });
        Res.success(res, tutorial, 201, "tutorial created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const createUserTutorialProgressService = async (
    req: TReq,
    res: Response
): Promise<void> => {
    try {
        const data: DB.TCreateUserProgressInput = req.body;
        const progress = await DB.UserCreateTutorialProgress(data);
        Res.success(res, progress, 201, "tutorial progress created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
