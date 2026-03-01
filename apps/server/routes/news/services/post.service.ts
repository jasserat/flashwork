import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";
/**
 * Creates a new news entry.
 */
export const createNewsService = async (req: TReq, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            Res.failed(res, null, 400, "User not authenticated");
            return;
        }

        const { enterpriseId, recipients, ...newsData } = req.body;

        const recipientIds = Array.isArray(recipients)
            ? recipients.map((r: { accountId: string }) => r.accountId)
            : [];

        const createdNews = await DB.createNews({
            ...newsData,
            Account: { connect: { id: req.user.id } },
            enterpriseNews: enterpriseId
                ? {
                      create: {
                          enterprise: { connect: { id: enterpriseId } },
                      },
                  }
                : undefined,
            recipientIds,
        });

        Res.success(res, createdNews, 201, "news");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
