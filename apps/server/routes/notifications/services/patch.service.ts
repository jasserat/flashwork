import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const updateNotificationService = async (req: TReq, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const updated = await DB.updateNotification(id);
        Res.success(res, updated, 200, "notification updated");
    } catch (error) {
        Res.failed(res, null, undefined, undefined, error);
    }
};

export const markNotificationReadService = async (req: TReq, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      Res.failed(res, null, 401, "User not authenticated");
      return;
    }

    const notificationId = req.params.id;
    if (!notificationId) {
      Res.failed(res, null, 400, "notification id is required");
      return;
    }

    const updated = await DB.markNotificationAsReadForUser(notificationId, req.user.id);
    Res.success(res, updated, 200, "notification marked as read");
  } catch (error) {
    Res.failed(res, null, undefined, undefined, error);
  }
};