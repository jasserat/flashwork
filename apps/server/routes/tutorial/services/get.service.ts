import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const getTutorialByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const tutorial = await DB.getTutorialById(id);
        if (!tutorial) {
            Res.failed(res, null, 404, "Tutorial not found");
            return;
        }
        Res.success(res, tutorial, 200, "tutorial");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getAllTutorialsService = async (_req: TReq, res: Response): Promise<void> => {
    try {
        const tutorials = await DB.getAllTutorials();
        Res.success(res, tutorials, 200, "tutorials");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getTutorialsByEnterpriseIdService = async (
    req: TReq,
    res: Response
): Promise<void> => {
    try {
        const { enterpriseId } = req.params;
        const tutorials = await DB.getTutorialsByEnterpriseId(enterpriseId);
        Res.success(res, tutorials, 200, "tutorials IDS");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

/**
 * @description Fetch all tutorial progress for a specific user.
 * @param req - Express request object
 * @param res - Express response object
 * @returns {Promise<void>}
 */
export const getUserTutorialProgressService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const progress = await DB.userProgressionself(id);
        if (!progress || progress.length === 0) {
            Res.failed(res, null, 404, "No progress found for this user");
            return;
        }
        Res.success(res, progress, 200, "user tutorial progress");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const getEnterpriseUserTutorialProgressService = async (
    req: TReq,
    res: Response
): Promise<void> => {
    try {
        const { enterpriseId } = req.params;
        const progress = await DB.enterpriseUserProgression(enterpriseId);
        if (!progress || progress.length === 0) {
            Res.failed(res, null, 404, "No progress found for this enterprise");
            return;
        }
        Res.success(res, progress, 200, "enterprise user tutorial progress");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

/**
 * @description Fetch all user tutorial progressions.
 * @param req - Express request object
 * @param res - Express response object
 * @returns {Promise<void>}
 */
export const getAllUserTutorialProgressService = async (
    _req: TReq,
    res: Response
): Promise<void> => {
    try {
        const progress = await DB.userProgressionAll();
        if (!progress || progress.length === 0) {
            Res.failed(res, null, 404, "No progress found for any users");
            return;
        }
        Res.success(res, progress, 200, "all user tutorial progress");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
