import { TReq } from "@repo/types";
import { NextFunction, Response } from "express";
import * as Res from "../utils/response";

export const adminOrResponsableMiddleware = (req: TReq, res: Response, next: NextFunction) => {
    const role = req.user?.role;

    if (!role || (role !== "SUPER_ADMIN" && role !== "RESPONSABLE")) {
        return Res.failed(res, null, 403, "Accès réservé au Super Admin ou Responsable.");
    }

    next();
};
