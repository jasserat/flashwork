import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const createNotificationService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { payload, senderId, receiverId } = req.body;
        const created = await DB.createNotification(payload, senderId, receiverId);
        Res.success(res, created, 201, "notification created");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};
