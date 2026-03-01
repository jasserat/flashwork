import { TReq } from "@repo/types";
import { NextFunction, Response } from "express";
import * as Res from "../utils/response";

export const superAdminMiddleware = (req: TReq, res: Response, next: NextFunction) => {
    try {
        const role = req.user?.role;

        if (!role || role !== "SUPER_ADMIN") throw new Error();
        next();
    } catch (error) {
        Res.failed(res, null, 401, "Vous n'avez pas les droits !");
        return;
    }
};
