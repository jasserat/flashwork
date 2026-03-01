import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

/**
 * Deletes a news item by ID.
 */
export const deleteNewsService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedNews = await DB.deleteNews(id);
        Res.success(res, deletedNews, 200, "news deleted");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
