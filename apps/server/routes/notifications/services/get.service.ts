import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import { Response } from "express";
import * as Res from "../../../utils/response";

export const getNotificationsService = async (req: TReq, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      Res.failed(res, null, 401, "User not authenticated");
      return;
    }

    const notifications = await DB.getNotifications(req.user.id);
    Res.success(res, notifications, 200, "notifications");
  } catch (error) {
    Res.failed(res, null, undefined, undefined, error);
  }
};

export const getAllNotificationsService = async (req: TReq, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      Res.failed(res, null, 401, "User not authenticated");
      return;
    }

    const notifications = await DB.getAllNotificationsForAccount(req.user.id);
    Res.success(res, notifications, 200, "notifications");
  } catch (error) {
    Res.failed(res, null, undefined, undefined, error);
  }
};
