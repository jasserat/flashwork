import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

/**
 * Retrieves a single news item by ID.
 */
export const getNewsByIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const news = await DB.getNewsById(id);
        if (!news) {
            Res.failed(res, null, 404, "News not found");
            return;
        }
        Res.success(res, news, 200, "news");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

/**
 * Retrieves all news items.
 */
export const getAllNewsService = async (_req: TReq, res: Response): Promise<void> => {
    try {
        const news = await DB.getAllNews();
        Res.success(res, news, 200, "news");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

/**
 * Retrieves news associated with a specific account.
 */
export const getNewsByAccountIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        const news = await DB.getNewsByAccountId(req.user.id);
        Res.success(res, news, 200, "news");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

/**
 * Retrieves news associated with a specific enterprise.
 */
export const getNewsByEnterpriseIdService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { enterpriseId } = req.params;
        if (!req.user || !req.user.role) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }
        if (req.user.role !== "USER" && req.user.role !== "RESPONSABLE") {
            Res.failed(res, null, 403, "User role not authorized");
            return;
        }
        const news = await DB.getNewsByEnterpriseId(enterpriseId, req.user.id, req.user.role);
        Res.success(res, news, 200, "news");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
