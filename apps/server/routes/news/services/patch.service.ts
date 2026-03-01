import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

/**
 * Updates a news item by ID.
 */
export const updateNewsService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const updatedNews = await DB.updateNews(id, req.body);
        Res.success(res, updatedNews, 200, "news");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
