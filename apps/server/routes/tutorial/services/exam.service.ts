import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const getTutorialExamForUserService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { tutorialId } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            Res.failed(res, null, 401, "Unauthorized");
            return;
        }

        const exam = await DB.getTutorialExamForUser(tutorialId, userId);
        if (!exam) {
            Res.failed(res, null, 404, "Exam not found");
            return;
        }
        Res.success(res, exam, 200, "tutorial exam");
    } catch (error: any) {
        const msg = typeof error?.message === "string" ? error.message : "";
        if (msg.toLowerCase().includes("progress") || msg.toLowerCase().includes("finish")) {
            Res.failed(res, null, 403, msg);
            return;
        }
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const submitTutorialExamAttemptService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { tutorialId } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            Res.failed(res, null, 401, "Unauthorized");
            return;
        }

        const { answers } = req.body || {};
        if (!answers) {
            Res.failed(res, null, 400, "answers are required");
            return;
        }

        const result = await DB.submitTutorialExamAttempt({ tutorialId, userId, answers });
        Res.success(res, result, 201, "attempt saved");
    } catch (error: any) {
        const msg = typeof error?.message === "string" ? error.message : "";
        if (msg.toLowerCase().includes("progress") || msg.toLowerCase().includes("finish")) {
            Res.failed(res, null, 403, msg);
            return;
        }
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const listMyTutorialExamAttemptsService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { tutorialId } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            Res.failed(res, null, 401, "Unauthorized");
            return;
        }

        const attempts = await DB.listMyExamAttempts(tutorialId, userId);
        Res.success(res, attempts, 200, "attempts");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
