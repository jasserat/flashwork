import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const updateTutorialService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const updated = await DB.updateTutorial(id, req.body);
        Res.success(res, updated, 200, "tutorial updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const updateUserTutorialProgressService = async (
    req: TReq,
    res: Response
): Promise<void> => {
    try {
        const data: DB.TCreateUserProgressInput = req.body;
        const existing = await DB.userprogressionbyid(data.userId, data.tutorialId);
        if (existing) {
            if (existing.completed) {
                Res.failed(res, null, 400, "already completed");
            } else if (existing.progress >= (data.progress ?? 0)) {
                Res.failed(res, null, 400, "progress must be greater than previous");
            } else {
                const progress = await DB.UserUpdateTutorialProgress(data);
                Res.success(res, progress, 200, "tutorial progress updated");
            }
        } else {
            const progress = await DB.UserCreateTutorialProgress(data);
            Res.success(res, progress, 201, "tutorial progress created");
        }
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
